import { Container, headingStyles } from './ui.tsx'

const steps = [
  {
    title: 'Brief',
    body: 'Tell us about your business, your customers and what the site needs to do.',
  },
  {
    title: 'Quote',
    body: 'You get a written quote with the scope and price before any work starts.',
  },
  {
    title: 'Design',
    body: 'You review the design and ask for changes before we write any code.',
  },
  {
    title: 'Build and launch',
    body: 'We build the site, test it on phones and desktops, and launch it on your domain.',
  },
]

export default function Process() {
  return (
    <section id="process" className="scroll-mt-16 bg-paper">
      <Container className="py-20 sm:py-28">
        <h2 className={`${headingStyles} text-[clamp(2.5rem,5.5vw,4.5rem)]`}>How we work</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-ink pt-5">
              <p aria-hidden="true" className="font-serif text-5xl leading-none text-ink/35">
                {index + 1}
              </p>
              <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
