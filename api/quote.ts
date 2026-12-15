// Vercel serverless function: POST /api/quote
// Receives the quote form and emails it to QUOTE_TO_EMAIL through Resend.

type QuoteRequest = {
  name?: unknown
  email?: unknown
  business?: unknown
  service?: unknown
  message?: unknown
  website?: unknown // spam trap, must be empty
}

const SERVICES = ['A website', 'An MCP integration', 'Both', 'Not sure yet']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  let body: QuoteRequest
  try {
    body = (await request.json()) as QuoteRequest
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  // Bots fill the hidden field. Pretend it worked so they move on.
  if (text(body.website, 200)) {
    return json({ ok: true })
  }

  const name = text(body.name, 100)
  const email = text(body.email, 200)
  const business = text(body.business, 150)
  const service = text(body.service, 50)
  const message = text(body.message, 5000)

  if (!name || !message) {
    return json({ error: 'Please fill in your name and a short description of the project.' }, 400)
  }
  if (!EMAIL_PATTERN.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400)
  }
  if (!SERVICES.includes(service)) {
    return json({ error: 'Please choose what you need.' }, 400)
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.QUOTE_TO_EMAIL
  const from = process.env.QUOTE_FROM_EMAIL ?? 'TwoFold Digital <onboarding@resend.dev>'

  if (!apiKey || !to) {
    console.error('quote: RESEND_API_KEY or QUOTE_TO_EMAIL is not set')
    return json({ error: 'The form is not set up yet. Please try again later.' }, 500)
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${business || '(not given)'}`,
    `Needs: ${service}`,
    '',
    message,
  ]

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Quote request from ${name}${business ? ` (${business})` : ''}`,
      text: lines.join('\n'),
    }),
  })

  if (!response.ok) {
    console.error('quote: Resend returned', response.status, await response.text())
    return json({ error: 'Your request could not be sent. Please try again.' }, 502)
  }

  return json({ ok: true })
}
