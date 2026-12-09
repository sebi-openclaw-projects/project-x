import { Container, headingStyles } from './ui.tsx'

const services = [
  {
    title: 'Websites',
    body: 'A site designed around your business. Built in React, quick to load on a phone, and hosted on Vercel.',
    points: [
      'You approve the design before we build',
      'Works on phones, tablets and desktops',
      'Enquiries from the contact form go straight to your email',
    ],
  },
  {
    title: 'MCP integrations',
    body: 'MCP (Model Context Protocol) is an open standard that lets AI assistants connect to outside systems. We build MCP servers that give AI assistants controlled access to your data and tools.',
    points: [
      'Examples: checking stock, looking up a booking, finding an order',
      'The assistant only reaches what you choose to expose',
      'Built around the systems you already use',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-charcoal text-on-dark">
      <Container className="py-20 sm:py-28">
        <h2 className={`${headingStyles} text-[clamp(2.5rem,5.5vw,4.5rem)]`}>What we do</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="flex flex-col rounded-2xl border border-white/15 p-7 sm:p-9">
              <h3 className="font-serif text-4xl">{service.title}</h3>
              <p className="mt-4 leading-relaxed text-on-dark-muted">{service.body}</p>
              <ul className="mt-8 space-y-3 border-t border-white/15 pt-7 text-[15px]">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-pen-green" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
