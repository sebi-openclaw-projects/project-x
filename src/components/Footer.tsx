import { site } from '../config/site.ts'
import { Container } from './ui.tsx'

export default function Footer() {
  return (
    <footer className="bg-night text-on-dark-muted">
      <Container className="flex flex-col gap-3 py-10 text-sm sm:flex-row sm:items-end sm:justify-between">
        <p className="font-serif text-3xl leading-none text-on-dark">{site.name}</p>
        <p>
          © {new Date().getFullYear()} {site.name}. {site.country}.
        </p>
      </Container>
    </footer>
  )
}
