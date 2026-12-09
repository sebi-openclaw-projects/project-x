import { Container, buttonStyles, headingStyles } from './ui.tsx'
import { SiteSketch, Underline } from './Sketch.tsx'

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-16 overflow-hidden bg-charcoal text-on-dark">
      <Container className="flex flex-col items-center pt-20 text-center sm:pt-28">
        <h1 className={`${headingStyles} max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)]`}>
          Websites for{' '}
          <span className="relative inline-block">
            South African
            <Underline className="absolute -bottom-1 left-0 h-3 w-full text-pen-green sm:-bottom-2" />
          </span>{' '}
          businesses.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted sm:text-xl">
          Custom sites built in React, hosted on Vercel and launched on your own domain.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#contact" className={buttonStyles.light}>
            Get a quote
          </a>
          <a href="#process" className={buttonStyles.outlineLight}>
            How we work
          </a>
        </div>
        <SiteSketch className="mt-16 -mb-2 w-full max-w-3xl text-white/55 sm:mt-20" />
      </Container>
    </section>
  )
}
