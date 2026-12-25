import { siteConfig } from '../config/siteConfig'

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string // honeypot
}

export interface ContactResult {
  mode: 'api' | 'mailto'
  delivered: boolean
  message: string
  mailtoHref?: string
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
  const name = sanitizeText(payload.name, 100)
  const email = sanitizeText(payload.email, 254)
  const subject = sanitizeText(payload.subject, 160)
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
  }

  const endpoint = siteConfig.contact.endpoint.trim()

  // Only attempt HTTP delivery if an explicit verified endpoint is configured via VITE_CONTACT_ENDPOINT
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(clean),
    })

    if (!response.ok) {
      throw new Error(
        `Email service returned HTTP ${response.status}. You can use your email app directly instead.`
      )
    }

    return {
      mode: 'api',
      delivered: true,
      message: 'Your message was delivered via the configured email service.',
    }
  }

  // Honest mailto handoff when no server-side form endpoint is configured
  const mailtoHref = buildMailtoHref(clean)
  return {
    mode: 'mailto',
    delivered: false,
    mailtoHref,
    message:
      'No form backend is configured on this static deployment yet — opening your default email app with your pre-filled message.',
  }
}
