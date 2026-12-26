import nodemailer from 'nodemailer'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RATE_WINDOW_MS = 60_000
const MAX_REQUESTS_PER_WINDOW = 5
const ipBuckets = new Map()

function sanitize(value, maxLength) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength)
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for']
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(ip) {
  const now = Date.now()
  const recent = (ipBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipBuckets.set(ip, recent)
    return true
  }
  recent.push(now)
  ipBuckets.set(ip, recent)
  return false
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    return JSON.parse(req.body || '{}')
  }

  const chunks = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

async function sendViaGmailSmtp({ toEmail, gmailUser, appPassword, name, email, subject, message }) {
  const cleanUser = gmailUser.trim()
  const cleanDisplayName = name.replace(/["\r\n]/g, '')
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: cleanUser,
      pass: appPassword,
    },
  })

  await transporter.sendMail({
    from: `"Portfolio Contact · ${cleanDisplayName}" <${cleanUser}>`,
    to: toEmail.trim(),
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `New message from your portfolio contact form:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
        <h2 style="margin-bottom: 12px; color: #0284c7;">New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
      </div>
    `,
  })
}

async function sendViaResend({ apiKey, toEmail, fromEmail, name, email, subject, message }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail || 'Portfolio Contact <onboarding@resend.dev>',
      to: [toEmail.trim()],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    }),
  })

  const raw = await res.text()
  if (!res.ok) {
    const err = new Error(`Resend API error (${res.status}): ${raw.slice(0, 200)}`)
    err.publicHint =
      res.status === 401 || res.status === 403
        ? 'Resend rejected the API key or unverified sender/recipient.'
        : `Resend API returned HTTP ${res.status}.`
    throw err
  }
}

async function sendViaWeb3Forms({ accessKey, name, email, subject, message, origin }) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(origin ? { Origin: origin, Referer: origin } : {}),
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      subject: `[Portfolio] ${subject}`,
      message,
    }),
  })

  const raw = await res.text()
  let data = null
  try {
    data = JSON.parse(raw)
  } catch {
    const err = new Error(`Web3Forms non-JSON response (${res.status})`)
    err.publicHint =
      res.status === 403
        ? 'Web3Forms blocked the server request (Cloudflare protection). Use Gmail App Password, Resend, or VITE_WEB3FORMS_ACCESS_KEY.'
        : `Web3Forms returned unexpected response (HTTP ${res.status}).`
    throw err
  }

  if (!res.ok || !data?.success) {
    const err = new Error(data?.message || `Web3Forms error (${res.status})`)
    err.publicHint = data?.message || `Web3Forms returned HTTP ${res.status}.`
    throw err
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  const ip = getClientIp(req)
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent recently. Please wait a minute and try again.',
    })
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' })
  }

  // Honeypot anti-spam field
  if (body.website && String(body.website).trim().length > 0) {
    return res.status(400).json({ ok: false, error: 'Spam check failed.' })
  }

  const name = sanitize(body.name, 100)
  const email = sanitize(body.email, 254)
  const subject = sanitize(body.subject, 160)
  const message = sanitize(body.message, 3000)

  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please enter your name (min 2 chars).' })
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
  }
  if (subject.length < 3) {
    return res.status(400).json({ ok: false, error: 'Please enter a brief subject.' })
  }
  if (message.length < 10) {
    return res.status(400).json({ ok: false, error: 'Message must be at least 10 characters.' })
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || 'chaurasiyakrishn05@gmail.com').trim()
  const gmailUser = (process.env.GMAIL_USER || toEmail).trim()
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '')
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim()
  const web3FormsKey = (process.env.WEB3FORMS_ACCESS_KEY || '').trim()
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : undefined

  try {
    if (gmailAppPassword) {
      await sendViaGmailSmtp({
        toEmail,
        gmailUser,
        appPassword: gmailAppPassword,
        name,
        email,
        subject,
        message,
      })
      return res.status(200).json({
        ok: true,
        provider: 'gmail-smtp',
        message: 'Message sent directly to Krishna’s Gmail inbox.',
      })
    }

    if (resendApiKey) {
      await sendViaResend({
        apiKey: resendApiKey,
        toEmail,
        fromEmail: process.env.RESEND_FROM_EMAIL,
        name,
        email,
        subject,
        message,
      })
      return res.status(200).json({
        ok: true,
        provider: 'resend',
        message: 'Message sent directly to Krishna’s inbox.',
      })
    }

    if (web3FormsKey) {
      await sendViaWeb3Forms({
        accessKey: web3FormsKey,
        name,
        email,
        subject,
        message,
        origin,
      })
      return res.status(200).json({
        ok: true,
        provider: 'web3forms',
        message: 'Message sent directly to Krishna’s inbox.',
      })
    }

    console.warn(
      'Contact API: no email provider configured. Set GMAIL_APP_PASSWORD, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY in environment variables.'
    )
    return res.status(503).json({
      ok: false,
      notConfigured: true,
      error:
        'Direct form delivery is not active on this server yet. Please use "Use email app instead" or copy my email address.',
    })
  } catch (error) {
    console.error('Contact API delivery error:', error)
    let hint = error?.publicHint
    if (!hint && error?.code === 'EAUTH') {
      hint =
        'Gmail authentication failed — ensure GMAIL_USER matches the Google account and GMAIL_APP_PASSWORD is a valid 16-character Google App Password.'
    } else if (!hint && (error?.code === 'ETIMEDOUT' || error?.code === 'ECONNECTION')) {
      hint = 'Connection to the mail server timed out. Please try again.'
    }

    return res.status(502).json({
      ok: false,
      error:
        hint ||
        'Email delivery failed on the server. Please try again or email directly.',
    })
  }
}
