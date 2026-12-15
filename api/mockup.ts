// Vercel serverless function: POST /api/mockup
// Receives the free website demo form and emails it to QUOTE_TO_EMAIL through Resend.
// Accepts JSON (from the page's script) or a normal form post (if JavaScript is off).

type MockupRequest = {
  name?: unknown
  business?: unknown
  town?: unknown
  whatsapp?: unknown
  website?: unknown // spam trap, must be empty
}

// South African mobile or landline: 0XX XXX XXXX or +27 / 27 followed by 9 digits.
const SA_PHONE = /^(?:\+?27|0)\d{9}$/

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

async function readBody(request: Request): Promise<{ body: MockupRequest; isForm: boolean }> {
  const type = request.headers.get('content-type') ?? ''
  if (type.includes('application/json')) {
    return { body: (await request.json()) as MockupRequest, isForm: false }
  }
  const form = await request.formData()
  return { body: Object.fromEntries(form) as MockupRequest, isForm: true }
}

// Environment values pasted into Vercel sometimes carry spaces, line breaks or quotes.
function env(name: string): string {
  return (process.env[name] ?? '').trim().replace(/^["']|["']$/g, '').trim()
}

type Reply = { ok?: true; error?: string; reason?: string }

function reply(isForm: boolean, status: number, body: Reply) {
  if (isForm) {
    // No-JavaScript fallback: send the visitor back to the form with a status flag.
    const flag = body.ok ? 'sent' : 'error'
    return new Response(null, { status: 303, headers: { Location: `/?${flag}=1#demo` } })
  }
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: Request) {
  let parsed: { body: MockupRequest; isForm: boolean }
  try {
    parsed = await readBody(request)
  } catch {
    return reply(false, 400, { error: 'Invalid request.' })
  }
  const { body, isForm } = parsed

  // Bots fill the hidden field. Pretend it worked so they move on.
  if (text(body.website, 200)) {
    return reply(isForm, 200, { ok: true })
  }

  const name = text(body.name, 100)
  const business = text(body.business, 150)
  const town = text(body.town, 100)
  const whatsapp = text(body.whatsapp, 30)
  const digits = whatsapp.replace(/[\s()-]/g, '')

  if (!name || !business || !town) {
    return reply(isForm, 400, { error: 'Please fill in your name, business name and town.' })
  }
  if (!SA_PHONE.test(digits)) {
    return reply(isForm, 400, { error: 'Please enter a South African WhatsApp number, like 082 123 4567.' })
  }

  const apiKey = env('RESEND_API_KEY')
  const to = env('QUOTE_TO_EMAIL')
  const from = env('QUOTE_FROM_EMAIL') || 'TwoFold Digital <onboarding@resend.dev>'

  if (!apiKey || !to) {
    console.error(`mockup: missing settings: ${[!apiKey && 'RESEND_API_KEY', !to && 'QUOTE_TO_EMAIL'].filter(Boolean).join(', ')}. Add them in Vercel and redeploy.`)
    // `reason` shows in the browser's network tab, to help find the problem. It never contains secrets.
    return reply(isForm, 500, { error: 'The form is not set up yet.', reason: 'not_configured' })
  }

  const international = digits.startsWith('0') ? `27${digits.slice(1)}` : digits.replace(/^\+/, '')
  const lines = [
    `Name: ${name}`,
    `Business: ${business}`,
    `Town: ${town}`,
    `WhatsApp: ${whatsapp}`,
    `Chat: https://wa.me/${international}`,
    '',
    'Consent: agreed to be contacted on WhatsApp about the demo (see privacy notice).',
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
      subject: `Website demo request: ${business} (${town})`,
      text: lines.join('\n'),
    }),
  })

  if (!response.ok) {
    // Common causes: 401 = wrong API key; 403 = with the onboarding@resend.dev sender, Resend only
    // delivers to the email the Resend account was created with; 422 = badly formatted sender.
    console.error('mockup: Resend returned', response.status, await response.text())
    return reply(isForm, 502, { error: 'Your request could not be sent.', reason: `resend_${response.status}` })
  }

  return reply(isForm, 200, { ok: true })
}
