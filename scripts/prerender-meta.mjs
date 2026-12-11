/**
 * Post-build static pages (runs after `vite build` and `vite build --ssr src/entry-server.tsx`):
 * 1. dist/index.html gets the Overview markup rendered at build time (fast first paint, no JS needed).
 * 2. dist/work/<slug>/index.html is written for every case, with its rendered markup and with
 *    <title>, meta description, canonical, og:type/url/title/description and
 *    twitter:title/description replaced. GitHub Pages then serves case URLs with status 200
 *    (not via 404.html), and link previews and crawlers (no JavaScript) see the case meta.
 * Asset URLs are absolute (under /outsource-portfolio/), so the copies work in subfolders.
 * `data-path` on #root tells main.tsx which path the markup belongs to (hydrate vs fresh render).
 *
 * Run: npm run build (this is its last step)
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Replace the content of one tag; fail loudly if index.html no longer has it. */
function replaceOne(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-meta: ${label} not found in dist/index.html`)
  return html.replace(pattern, replacement)
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`)
  return replaceOne(html, re, `$1${escapeAttr(value)}$2`, `meta ${attr}=${key}`)
}

const BASE = '/outsource-portfolio/'
const ROOT_TAG = '<div id="root"></div>'

function withMarkup(shell, path, markup) {
  if (!shell.includes(ROOT_TAG)) throw new Error(`prerender-meta: ${ROOT_TAG} not found in dist/index.html`)
  return shell.replace(ROOT_TAG, `<div id="root" data-path="${path}">${markup}</div>`)
}

try {
  const { render, cases, caseCanonical } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
  const shell = await readFile(join(dist, 'index.html'), 'utf8')

  await writeFile(join(dist, 'index.html'), withMarkup(shell, BASE, render(BASE)))
  console.log('prerender-meta: index.html')

  for (const c of cases) {
    const url = caseCanonical(c.slug)
    const path = `${BASE}work/${c.slug}/`
    let html = withMarkup(shell, path, render(path))
    html = replaceOne(html, /<title>[^<]*<\/title>/, `<title>${escapeText(c.seo.title)}</title>`, '<title>')
    html = setMeta(html, 'name', 'description', c.seo.description)
    html = replaceOne(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`, 'canonical')
    html = setMeta(html, 'property', 'og:type', 'article')
    html = setMeta(html, 'property', 'og:url', url)
    html = setMeta(html, 'property', 'og:title', c.seo.title)
    html = setMeta(html, 'property', 'og:description', c.seo.description)
    html = setMeta(html, 'name', 'twitter:title', c.seo.title)
    html = setMeta(html, 'name', 'twitter:description', c.seo.description)

    const dir = join(dist, 'work', c.slug)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), html)
    console.log(`prerender-meta: work/${c.slug}/index.html`)
  }
} finally {
  await rm(ssrDir, { recursive: true, force: true })
}
