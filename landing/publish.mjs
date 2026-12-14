// Copies the finished landing page into dist/, which is the folder Vercel serves.
// Only the files visitors need go in: no build scripts or Tailwind source.
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs'

const files = ['index.html', 'privacy.html', 'og-image.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap.xml', 'fonts']
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const f of files) {
  if (!existsSync(`landing/${f}`)) throw new Error(`Missing landing/${f}`)
  cpSync(`landing/${f}`, `dist/${f}`, { recursive: true })
}
console.log(`Copied ${files.length} items to dist/`)
