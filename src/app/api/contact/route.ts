import { Resend } from 'resend'
import { z } from 'zod'

import { canonicalClientAddress, checkRateLimit } from '@/lib/security/rate-limit'
import { escapeEmailText, normalizePlainText } from '@/lib/security/text'
import { verifyTurnstile } from '@/lib/security/turnstile'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  projectType: z.enum(['automation', 'mvp', 'product', 'web-application', 'consulting', 'hiring', 'other']),
  description: z.string().trim().min(20).max(3000),
  company: z.string().trim().max(160),
  budget: z.string().max(80),
  timeline: z.string().trim().max(160),
  website: z.union([z.literal(''), z.url().max(300)]),
  addressLine: z.string().max(0),
  turnstileToken: z.string().max(2048),
}).strict()

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 16_000) return Response.json({ message: 'The inquiry is too large.' }, { status: 413 })
  const address = canonicalClientAddress(request.headers)
  const limit = checkRateLimit(`contact:${address}`, 3, 30 * 60 * 1000)
  if (!limit.allowed) return Response.json({ message: 'Please wait before sending another inquiry.' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } })
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return Response.json({ message: 'Please check the inquiry fields.' }, { status: 400 })
  if (!(await verifyTurnstile(parsed.data.turnstileToken, 'contact_submit'))) return Response.json({ message: 'Bot protection could not verify the inquiry. Please try again or use email.' }, { status: 400 })

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL ?? 'ilyasdal@proton.me'
  if (!apiKey || !from) {
    if (process.env.NODE_ENV === 'production') return Response.json({ message: 'Email delivery is temporarily unavailable. Please email Ilyas directly.' }, { status: 503 })
    return Response.json({ message: 'Development delivery accepted.' }, { status: 202, headers: { 'Cache-Control': 'no-store' } })
  }

  const values = parsed.data
  const text = [
    `Name: ${escapeEmailText(normalizePlainText(values.name))}`,
    `Email: ${values.email}`,
    `Project type: ${values.projectType}`,
    values.company ? `Company: ${escapeEmailText(normalizePlainText(values.company))}` : '',
    values.budget ? `Budget: ${values.budget}` : '',
    values.timeline ? `Timeline: ${escapeEmailText(normalizePlainText(values.timeline))}` : '',
    values.website ? `Website: ${values.website}` : '',
    '',
    escapeEmailText(normalizePlainText(values.description)),
  ].filter((line) => line !== '').join('\n')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({ from, to, replyTo: values.email, subject: `Portfolio inquiry: ${values.projectType}`, text }, { idempotencyKey: crypto.randomUUID() })
    if (error) return Response.json({ message: 'Email delivery is temporarily unavailable. Please email Ilyas directly.' }, { status: 502 })
    return Response.json({ message: 'Inquiry sent.' }, { status: 202, headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ message: 'Email delivery is temporarily unavailable. Please email Ilyas directly.' }, { status: 502 })
  } finally {
    clearTimeout(timer)
  }
}
