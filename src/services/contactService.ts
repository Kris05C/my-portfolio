import { siteConfig } from '../config/siteConfig'

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string // honeypot
}

export interface ContactResult {
  delivered: boolean
  provider?: string
  message: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function sanitizeText(value: string, maxLength: number): string {
  return value.replace(/[<>]/g, '').trim().slice(0, maxLength)
}

export function validateContactPayload(payload: ContactPayload): string | null {
  if (payload.website && payload.website.trim().length > 0) {
    return 'Spam check triggered.'
  }
  const name = payload.name.trim()
  const email = payload.email.trim()
  const subject = payload.subject.trim()
  const message = payload.message.trim()

  if (name.length < 2) return 'Please enter your name (at least 2 characters).'
  if (!EMAIL_REGEX.test(email)) return 'Please enter a valid email address.'
  if (subject.length < 3) return 'Please provide a brief subject line.'
  if (message.length < 10) return 'Please write a message of at least 10 characters.'
  return null
}

export function buildMailtoHref(payload: ContactPayload): string {
  const name = sanitizeText(payload.name, 100) || 'Visitor'
  const email = sanitizeText(payload.email, 254)
  const subject = sanitizeText(payload.subject, 160) || 'Portfolio Inquiry'
  const message = sanitizeText(payload.message, 3000)
  const body = `Hi Krishna,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}`
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`
}

export async function submitContactMessage(
  rawPayload: ContactPayload
): Promise<ContactResult> {
  const validationError = validateContactPayload(rawPayload)
  if (validationError) {
    throw new Error(validationError)
  }

  const clean: ContactPayload = {
    name: sanitizeText(rawPayload.name, 100),
    email: sanitizeText(rawPayload.email, 254),
    subject: sanitizeText(rawPayload.subject, 160),
    message: sanitizeText(rawPayload.message, 3000),
    website: rawPayload.website || '',
  }

  const endpoint = siteConfig.contact.endpoint.trim() || '/api/contact'
  const web3Key = siteConfig.contact.web3FormsKey.trim()

  // Optional direct client-side Web3Forms delivery if VITE_WEB3FORMS_ACCESS_KEY is configured
  if (!siteConfig.contact.endpoint.trim() && web3Key) {
    const w3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3Key,
        name: clean.name,
        email: clean.email,
        subject: `[Portfolio] ${clean.subject}`,
        message: clean.message,
      }),
    })
    const w3Data = (await w3Res.json().catch(() => ({}))) as {
      success?: boolean
      message?: string
    }
    if (!w3Res.ok || !w3Data.success) {
      throw new Error(w3Data.message || `Email delivery returned HTTP ${w3Res.status}.`)
    }
    return {
      delivered: true,
      provider: 'web3forms-client',
      message: 'Your message was sent directly to Krishna’s inbox.',
    }
  }

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(clean),
    })
  } catch {
    throw new Error(
      `Could not reach the delivery service (${endpoint}). Please check your connection or email ${siteConfig.contact.email} directly.`
    )
  }

  let data: { ok?: boolean; error?: string; message?: string; provider?: string } = {}
  try {
    data = (await response.json()) as typeof data
  } catch {
    // Non-JSON response
  }

  if (!response.ok || data.ok === false) {
    throw new Error(
      data.error ||
        `Email service responded with HTTP ${response.status}. You can still copy my email or use your email app manually.`
    )
  }

  return {
    delivered: true,
    provider: data.provider,
    message: data.message || 'Your message was sent directly to Krishna’s inbox.',
  }
}
