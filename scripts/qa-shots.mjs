/* global window, document */ // used inside page.evaluate (browser context)
/**
 * Visual QA: full-page screenshots of the built site at 375 / 768 / 1440 px.
 * Usage: npm run build && npm run preview   (in another shell)
 *        node scripts/qa-shots.mjs [baseUrl]
 * Output: docs/qa-shots/local/<page>-<width>.jpg. Prints console errors, failed requests,
 * missing anchors and images without width/height. Exits 1 if any are found.
 */
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:4173/outsource-portfolio/'
const outDir = new URL('../docs/qa-shots/local/', import.meta.url)
const pages = [
  { name: 'overview', path: '' },
  { name: 'case01', path: 'work/bfk-homepage-cms/' },
  { name: 'case04', path: 'work/kodex-online-expo/' },
]
const widths = [375, 768, 1440]

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch()
const problems = []

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
  for (const p of pages) {
    const page = await context.newPage()
    page.on('console', (m) => m.type() === 'error' && problems.push(`[${p.name}@${width}] console: ${m.text()}`))
    page.on('pageerror', (e) => problems.push(`[${p.name}@${width}] pageerror: ${e.message}`))
    page.on('requestfailed', (r) => problems.push(`[${p.name}@${width}] request failed: ${r.url()}`))
    page.on('response', (r) => r.status() >= 400 && problems.push(`[${p.name}@${width}] HTTP ${r.status()}: ${r.url()}`))

    const res = await page.goto(base + p.path, { waitUntil: 'networkidle' })
    if (res && res.status() !== 200) problems.push(`[${p.name}@${width}] document status ${res.status()}`)

    // Load every lazy image before the full-page capture.
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 80))
      }
    })
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForLoadState('networkidle')
    // web fonts are requested 1s after load (main.tsx); wait for them before capturing
    await page.waitForFunction(() => [...document.styleSheets].some((s) => /fonts-/.test(s.href ?? '')), null, { timeout: 10000 })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForLoadState('networkidle')

    const report = await page.evaluate(() => ({
      noSize: [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src),
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      title: document.title,
    }))
    report.noSize.forEach((s) => problems.push(`[${p.name}@${width}] img without width/height: ${s}`))
    report.broken.forEach((s) => problems.push(`[${p.name}@${width}] broken img: ${s}`))
    if (report.overflow) problems.push(`[${p.name}@${width}] horizontal overflow`)

    if (p.name === 'overview') {
      for (const id of ['work', 'process', 'services', 'stack', 'trust', 'contact']) {
        if (!(await page.$(`#${id}`))) problems.push(`[overview@${width}] missing #${id}`)
      }
    }

    await page.screenshot({ path: fileURLToPath(new URL(`${p.name}-${width}.jpg`, outDir)), fullPage: true, type: 'jpeg', quality: 70 })
    console.log(`ok ${p.name}@${width}  "${report.title}"`)
    await page.close()
  }
  await context.close()
}

await browser.close()
if (problems.length) {
  console.log(problems.join('\n'))
  process.exitCode = 1
} else {
  console.log('no console errors, failed requests, missing anchors or unsized images')
}
