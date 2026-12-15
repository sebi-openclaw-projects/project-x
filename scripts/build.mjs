// Builds the website into dist/, the folder Vercel serves.
//  1. Compiles site/tailwind.css and inlines it into site/index.html and site/privacy.html.
//  2. Copies only the files visitors need from site/ into dist/.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, existsSync } from 'node:fs'

const tmp = 'site/.tw.css'
execFileSync('npx', ['@tailwindcss/cli', '-i', 'site/tailwind.css', '-o', tmp, '--minify'], { stdio: 'inherit' })
const css = readFileSync(tmp, 'utf8').trim()
rmSync(tmp)
for (const page of ['site/index.html', 'site/privacy.html']) {
  const html = readFileSync(page, 'utf8')
  if (!html.includes('/*tw-start*/')) throw new Error(`${page} has no /*tw-start*/ marker`)
  writeFileSync(page, html.replace(/\/\*tw-start\*\/[\s\S]*?\/\*tw-end\*\//, () => `/*tw-start*/${css}/*tw-end*/`))
}
console.log(`Inlined ${(css.length / 1024).toFixed(1)} KB of CSS into site/index.html and site/privacy.html`)

const files = ['index.html', 'privacy.html', 'og-image.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap.xml', 'fonts']
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const f of files) {
  if (!existsSync(`site/${f}`)) throw new Error(`Missing site/${f}`)
  cpSync(`site/${f}`, `dist/${f}`, { recursive: true })
}
console.log(`Copied ${files.length} items to dist/`)
