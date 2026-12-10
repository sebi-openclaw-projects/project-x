// Compiles landing/tailwind.css and inlines it into landing/index.html.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const out = 'landing/.tw.css'
execFileSync('npx', ['@tailwindcss/cli', '-i', 'landing/tailwind.css', '-o', out, '--minify'], { stdio: 'inherit' })
const css = readFileSync(out, 'utf8').trim()
rmSync(out)
const html = readFileSync('landing/index.html', 'utf8')
const next = html.replace(/\/\*tw-start\*\/[\s\S]*?\/\*tw-end\*\//, () => `/*tw-start*/${css}/*tw-end*/`)
writeFileSync('landing/index.html', next)
console.log(`Inlined ${(css.length / 1024).toFixed(1)} KB of CSS into landing/index.html`)
