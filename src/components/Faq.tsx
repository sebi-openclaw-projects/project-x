import { Container, headingStyles } from './ui.tsx'

const questions = [
  {
    q: 'How much does a website cost?',
    a: 'It depends on the number of pages and what the site needs to do. Send us a short brief and we will reply with a written quote.',
  },
  {
    q: 'What is MCP, and do I need it?',
    a: 'MCP lets an AI assistant read from, and act in, systems such as a booking calendar or a product list. Many businesses only need a website. We will tell you if MCP makes sense for yours.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-line bg-paper-2">
      <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
        <h2 className={`${headingStyles} text-[clamp(2.5rem,5.5vw,4.5rem)]`}>Questions</h2>
        <dl className="divide-y divide-ink/15 border-y border-ink/15">
          {questions.map((item) => (
            <div key={item.q} className="py-7">
              <dt className="text-lg font-semibold">{item.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
