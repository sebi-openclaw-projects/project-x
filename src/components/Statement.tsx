import { Container, headingStyles } from './ui.tsx'
import { Arrow, Circle } from './Sketch.tsx'

const launchChecklist = [
  'Your own domain name',
  'A favicon, page titles and descriptions for search engines',
  'A privacy policy written for POPIA',
  'Terms and conditions',
  'A contact form that sends enquiries to your inbox',
]

export default function Statement() {
  return (
    <section className="bg-paper-2">
      <Container className="py-20 sm:py-28">
        <p className={`${headingStyles} max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.12]`}>
          A lot of small businesses are stuck with a slow template site, or no site at all. We build each site{' '}
          <span className="relative ms-0.5 inline-block">
            from scratch
            <Circle className="pointer-events-none absolute -top-1.5 -left-2.5 h-[calc(100%+0.75rem)] w-[calc(100%+1.25rem)] text-pen-green" />
          </span>
          , around what your business does and how your customers find you.
        </p>
        <div className="mt-4 flex items-start gap-2 pl-[min(40vw,22rem)] text-pen-green-text">
          <Arrow className="h-10 w-16 shrink-0 -scale-x-100 rotate-180" />
          <p className="mt-6 text-[15px] font-medium">No templates, no page builders.</p>
        </div>

        <div className="mt-16 border-t border-ink/15 pt-10">
          <h2 className="text-sm font-semibold">Every site launches with</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
            {launchChecklist.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-snug text-muted">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-pen-green-text">
                  <path d="M2.5 8.5 C 4 10, 5.5 11.5, 6.5 12.5 C 8.5 9, 10.5 6.5, 13.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
