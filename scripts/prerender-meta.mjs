/**
 * Post-build: write dist/work/<slug>/index.html for every case so GitHub Pages
 * serves case URLs with status 200 (not via 404.html), and link previews and
 * crawlers (no JavaScript) see the case title, description, canonical and OG tags.
 *
 * Each file is dist/index.html with these replaced: <title>, meta description,
 * canonical, og:type/url/title/description, twitter:title/description.
 * The app shell and asset URLs (absolute, under /outsource-portfolio/) stay the same.
 *
 * Case data comes straight from src/content/cases.ts and site.ts (compiled with
 * Vite's esbuild transform, both files only use type imports).
 *
 * Run: node scripts/prerender-meta.mjs   (part of `npm run build`)
 */
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { transformWithEsbuild } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')

async function loadTs(tmp, name) {
  const src = await readFile(join(root, 'src/content', `${name}.ts`), 'utf8')
  const { code } = await transformWithEsbuild(src, `${name}.ts`, { loader: 'ts', format: 'esm' })
  // cases.ts and site.ts import only types from './types', which esbuild drops.
  const file = join(tmp, `${name}.mjs`)
  await writeFile(file, code)
  return import(pathToFileURL(file).href)
}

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

const tmp = await mkdtemp(join(tmpdir(), 'prerender-'))
try {
  const [{ cases }, { caseCanonical }] = await Promise.all([loadTs(tmp, 'cases'), loadTs(tmp, 'site')])
  const shell = await readFile(join(dist, 'index.html'), 'utf8')

  for (const c of cases) {
    const url = caseCanonical(c.slug)
    let html = shell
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
  await rm(tmp, { recursive: true, force: true })
}
