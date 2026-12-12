import puppeteer from 'puppeteer-core'
import fs from 'node:fs/promises'
const OUT = '/downloads/review5'
await fs.mkdir(OUT, { recursive: true })
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb'] })
const errs = []
for (const lang of ['en', 'ar']) {
  const p = await b.newPage()
  p.on('pageerror', (e) => errs.push(`${lang} ${e.message}`))
  p.on('console', (m) => { if (m.type() === 'error') errs.push(`${lang} :: ${m.text()}`) })
  await p.evaluateOnNewDocument((l) => localStorage.setItem('cinder.locale', l), lang)
  await p.setViewport({ width: 1440, height: 900 })
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 90000 })
  await p.evaluate(async () => { await document.fonts.ready })
  await new Promise((r) => setTimeout(r, 1600))
  await p.screenshot({ path: `${OUT}/hero-${lang}.jpg`, type: 'jpeg', quality: 92 })
  await p.goto('http://127.0.0.1:4173/visit', { waitUntil: 'networkidle0', timeout: 90000 })
  await new Promise((r) => setTimeout(r, 1200))
  await p.evaluate(() => window.scrollTo({ top: 420, behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 700))
  await p.screenshot({ path: `${OUT}/visit-${lang}.jpg`, type: 'jpeg', quality: 92 })
  await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 700))
  await p.screenshot({ path: `${OUT}/footer-${lang}.jpg`, type: 'jpeg', quality: 92 })
  await p.close()
}
await b.close()
console.log('shots', JSON.stringify(errs.slice(0, 4)))
