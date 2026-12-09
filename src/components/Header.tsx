import { site } from '../config/site.ts'
import { Container, buttonStyles } from './ui.tsx'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How we work' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-serif text-[28px] leading-none">
          {site.name}
        </a>
        <nav aria-label="Main" className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 text-[15px] font-medium md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-ink/80 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className={`${buttonStyles.dark} px-4 py-2`}>
            Get a quote
          </a>
        </nav>
      </Container>
    </header>
  )
}
