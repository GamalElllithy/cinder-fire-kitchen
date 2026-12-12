import puppeteer from 'puppeteer-core'
import fs from 'node:fs/promises'

const BASE = 'http://127.0.0.1:4173'
const OUT = '/downloads/cinder-scenes'
const only = process.argv[2]
const lang = (process.argv.find((a) => a.startsWith('--lang=')) ?? '--lang=en').split('=')[1]

const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'],
})

const errors = []

async function settle(page, ms = 650) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true })
              img.addEventListener('error', res, { once: true })
              setTimeout(res, 3000)
            }),
      ),
    )
  })
  await new Promise((r) => setTimeout(r, ms))
}

const manifest = []

for (const [label, viewport, scale] of [
  ['desktop', { width: 1440, height: 900 }, 1],
  ['mobile', { width: 390, height: 844 }, 2],
].filter(([l]) => !only || l === only)) {
  await fs.mkdir(`${OUT}/${label}${lang === 'ar' ? '-ar' : ''}`, { recursive: true })
  const page = await browser.newPage()
  await page.evaluateOnNewDocument((l) => {
    window.localStorage.setItem('cinder.locale', l)
  }, lang)
  await page.setViewport({ ...viewport, deviceScaleFactor: scale, isMobile: label === 'mobile', hasTouch: label === 'mobile' })
  page.on('pageerror', (e) => errors.push(`${label} ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label} :: ${m.text()}`) })

  // ---- home scenes ----
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(page)
  // load every image first so section positions are measured against the final layout
  await page.evaluate(async () => {
    const imgs = [...document.images]
    imgs.forEach((img) => { img.loading = 'eager' })
    await Promise.all(imgs.map((img) => img.complete && img.naturalWidth > 0 ? Promise.resolve() : new Promise((res) => { img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true }); setTimeout(res, 4000) })))
  })
  await new Promise((r) => setTimeout(r, 600))
  const scenes = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('main section'), document.querySelector('footer')].filter(Boolean)
    return nodes.map((el, i) => {
      const h = el.querySelector('h1, h2')
      return {
        i,
        top: Math.round(el.getBoundingClientRect().top + window.scrollY),
        name: (h?.textContent ?? el.tagName).replace(/\s+/g, ' ').trim(),
      }
    })
  })
  const pageHeight = await page.evaluate(() => document.body.scrollHeight)
  for (const scene of scenes) {
    const isFooter = scene.name === 'FOOTER'
    const y = scene.i === 0 ? 0 : isFooter ? pageHeight : Math.max(0, scene.top - 76)
    await page.evaluate((y) => window.scrollTo({ top: y, left: 0, behavior: 'instant' }), y)
    await settle(page, 520)
    const dirOut = `${OUT}/${label}${lang === 'ar' ? '-ar' : ''}`
    const file = `${dirOut}/${String(scene.i + 1).padStart(2, '0')}-${slug(scene.name) || 'scene'}.jpg`
    await page.screenshot({ path: file, type: 'jpeg', quality: 92 })
    manifest.push({ viewport: label, file, name: scene.name, y })
  }

  // ---- inner pages ----
  const pages = label === 'desktop'
    ? [['menu', '/menu'], ['dish', '/menu/ember-roasted-chicken'], ['story', '/story'], ['people', '/people'], ['experience', '/experience'], ['reservations', '/reservations'], ['visit', '/visit']]
    : [['menu', '/menu'], ['reservations', '/reservations'], ['visit', '/visit']]
  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 90000 })
    await settle(page)
    const file = `${OUT}/${label}${lang === 'ar' ? '-ar' : ''}/page-${name}.jpg`
    await page.screenshot({ path: file, type: 'jpeg', quality: 92 })
    manifest.push({ viewport: label, file, name: `page:${name}`, y: 0 })
  }
  await page.close()
}

await fs.writeFile(`${OUT}/manifest-${lang}.json`, JSON.stringify(manifest, null, 1))
await browser.close()
console.log('scenes:', manifest.length)
console.log('errors:', errors.length ? JSON.stringify(errors.slice(0, 8)) : 'none')
