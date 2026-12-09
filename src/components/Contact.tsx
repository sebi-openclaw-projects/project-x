import { useState, type FormEvent } from 'react'
import { site } from '../config/site.ts'
import { Container, buttonStyles, headingStyles } from './ui.tsx'
import { EnvelopeSketch } from './Sketch.tsx'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputStyles =
  'mt-2 block w-full rounded-xl border border-white/20 bg-white/5 px-3.5 py-3 text-base font-normal text-white placeholder:text-white/45 focus:border-white focus:outline-none [&>option]:text-ink'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null
        throw new Error(body?.error ?? 'Something went wrong. Please try again.')
      }
      form.reset()
      setStatus('sent')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="scroll-mt-16 bg-charcoal text-on-dark">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className={`${headingStyles} text-[clamp(2.5rem,5.5vw,4.5rem)]`}>Get a quote</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-on-dark-muted">
            Tell us what you need and we will reply by email with a written quote.
          </p>
          {site.contactEmail && (
            <p className="mt-4 text-sm text-on-dark-muted">
              Or email{' '}
              <a href={`mailto:${site.contactEmail}`} className="text-white underline underline-offset-4">
                {site.contactEmail}
              </a>
            </p>
          )}
          <EnvelopeSketch className="mt-12 hidden w-56 text-white/50 lg:block" />
        </div>

        {status === 'sent' ? (
          <div role="status" className="self-start rounded-2xl border border-white/15 p-8">
            <h3 className="font-serif text-4xl">Thanks, your request was sent.</h3>
            <p className="mt-3 text-on-dark-muted">We will reply to the email address you gave us.</p>
            <button type="button" onClick={() => setStatus('idle')} className={`${buttonStyles.outlineLight} mt-6`}>
              Send another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Name
              <input name="name" type="text" autoComplete="name" required maxLength={100} className={inputStyles} />
            </label>
            <label className="text-sm font-semibold">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                className={inputStyles}
              />
            </label>
            <label className="text-sm font-semibold">
              Business name
              <input
                name="business"
                type="text"
                autoComplete="organization"
                maxLength={150}
                className={inputStyles}
              />
            </label>
            <label className="text-sm font-semibold">
              What do you need?
              <select name="service" required defaultValue="" className={inputStyles}>
                <option value="" disabled>
                  Choose one
                </option>
                <option>A website</option>
                <option>An MCP integration</option>
                <option>Both</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="text-sm font-semibold sm:col-span-2">
              About the project
              <textarea
                name="message"
                required
                rows={6}
                maxLength={5000}
                placeholder="What does your business do, and what should the site help with?"
                className={inputStyles}
              />
            </label>

            {/* Spam trap: hidden from people, often filled in by bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={status === 'sending'} className={`${buttonStyles.light} disabled:opacity-60`}>
                {status === 'sending' ? 'Sending…' : 'Send request'}
              </button>
              <p aria-live="polite" className="text-sm font-semibold text-[#f28b86]">
                {status === 'error' ? errorMessage : ''}
              </p>
            </div>
          </form>
        )}
      </Container>
    </section>
  )
}
