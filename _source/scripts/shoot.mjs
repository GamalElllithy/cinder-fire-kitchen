import puppeteer from 'puppeteer-core'
import fs from 'node:fs/promises'

const BASE = 'http://127.0.0.1:4173'
const OUT = '/downloads/cinder-shots'

const routes = [
  ['home', '/'],
  ['menu', '/menu'],
  ['dish', '/menu/ember-roasted-chicken'],
  ['story', '/story'],
  ['people', '/people'],
  ['experience', '/experience'],
  ['reservations', '/reservations'],
  ['visit', '/visit'],
]

const settle = async (page) => {
  await page.evaluate(async () => {
    await document.fonts.ready
    const step = Math.round(window.innerHeight * 0.65)
    const height = document.body.scrollHeight
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 70))
    }
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 250))
  })
  await new Promise((r) => setTimeout(r, 700))
}

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--force-color-profile=srgb',
    '--font-render-hinting=none',
  ],
})

const errors = []

const only = process.argv[2]
for (const [label, viewport, scale] of [
  ['desktop', { width: 1440, height: 900 }, 1],
  ['mobile', { width: 390, height: 844 }, 2],
].filter(([l]) => !only || l === only)) {
  await fs.mkdir(`${OUT}/${label}`, { recursive: true })
  const page = await browser.newPage()
  await page.setViewport({ ...viewport, deviceScaleFactor: scale, isMobile: label === 'mobile', hasTouch: label === 'mobile' })
  page.on('pageerror', (e) => errors.push(`${label} ${page.url()} :: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${label} console :: ${m.text()}`)
  })

  for (const [name, path] of routes) {
    await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 90000 })
    await settle(page)
    await page.screenshot({ path: `${OUT}/${label}/${name}-fold.png`, fullPage: false })

    // Chrome resizes the viewport for a full-page capture, which re-triggers scroll
    // animations mid-capture. Pin every reveal to its finished state first.
    await page.addStyleTag({
      content:
        '[data-reveal]{opacity:1!important}[data-mask]{clip-path:none!important}[data-line]{transform:none!important}[data-parallax]{transform:none!important}',
    })
    // force every lazy image to load and decode before the full-page capture
    await page.evaluate(async () => {
      const imgs = [...document.images]
      imgs.forEach((img) => {
        const src = img.currentSrc || img.src
        img.removeAttribute('srcset')
        img.removeAttribute('sizes')
        img.loading = 'eager'
        if (src) img.src = src
      })
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((res) => {
                img.addEventListener('load', res, { once: true })
                img.addEventListener('error', res, { once: true })
                setTimeout(res, 4000)
              }),
        ),
      )
    })
    await new Promise((r) => setTimeout(r, 900))
    await page.screenshot({ path: `${OUT}/${label}/${name}.png`, fullPage: true })
    console.log('shot', label, name)
  }
  await page.close()
}

if (only) { await browser.close(); console.log('done', only); process.exit(0) }

// reservation flow: walk the six steps and capture the confirmation
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
page.on('pageerror', (e) => errors.push(`flow :: ${e.message}`))
await page.goto(`${BASE}/reservations`, { waitUntil: 'networkidle0' })
await settle(page)
const tomorrow = await page.evaluate(() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
})
await page.type('#date', tomorrow)
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Continue')?.click())
await new Promise((r) => setTimeout(r, 500))
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === '19:30')?.click())
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Continue')?.click())
await new Promise((r) => setTimeout(r, 400))
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === '4')?.click())
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Continue')?.click())
await new Promise((r) => setTimeout(r, 500))
await page.type('#name', 'Alex Moreau')
await page.type('#email', 'alex@example.com')
await page.type('#phone', '+1 917 555 0148')
await page.type('#notes', 'Quiet corner if possible')
await page.screenshot({ path: `${OUT}/desktop/reservations-details.png`, fullPage: false })
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Continue')?.click())
await new Promise((r) => setTimeout(r, 600))
await page.screenshot({ path: `${OUT}/desktop/reservations-review.png`, fullPage: false })
await page.evaluate(() => document.querySelector('input[type="checkbox"]')?.click())
await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Send request')?.click())
await new Promise((r) => setTimeout(r, 900))
await page.screenshot({ path: `${OUT}/desktop/reservations-status.png`, fullPage: false })
await page.close()

// overflow check across widths
const check = await browser.newPage()
const overflow = []
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  await check.setViewport({ width, height: 900, deviceScaleFactor: 1 })
  for (const [, path] of routes) {
    await check.goto(BASE + path, { waitUntil: 'networkidle0' })
    const res = await check.evaluate(
      () => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }),
    )
    if (res.scroll > res.client + 1) overflow.push(`${width}px ${path} ${res.scroll}>${res.client}`)
  }
}
await check.close()

await browser.close()
console.log('ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none')
console.log('OVERFLOW:', overflow.length ? JSON.stringify(overflow, null, 1) : 'none')
