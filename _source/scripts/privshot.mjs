import puppeteer from 'puppeteer-core'
import fs from 'node:fs/promises'
const OUT = '/downloads/review4'
await fs.mkdir(OUT, { recursive: true })
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb'] })
const errs = []
const clickByText = async (page, src) => page.evaluate((s) => {
  const rx = new RegExp(s, 'i')
  const el = [...document.querySelectorAll('button, a')].find((n) => rx.test((n.textContent || '').trim()))
  if (el) { el.click(); return true }
  return false
}, src)

for (const lang of ['en', 'ar']) {
  const p = await b.newPage()
  p.on('pageerror', (e) => errs.push(`${lang} ${e.message}`))
  p.on('console', (m) => { if (m.type() === 'error') errs.push(`${lang} :: ${m.text()}`) })
  await p.evaluateOnNewDocument((l) => localStorage.setItem('cinder.locale', l), lang)
  await p.setViewport({ width: 1440, height: 900 })
  await p.goto('http://127.0.0.1:4173/experience', { waitUntil: 'networkidle0', timeout: 90000 })
  await p.evaluate(async () => { await document.fonts.ready })
  await new Promise((r) => setTimeout(r, 1400))
  await p.evaluate(() => document.querySelector('#private-enquiry')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 900))
  await p.screenshot({ path: `${OUT}/experience-${lang}.jpg`, type: 'jpeg', quality: 92 })

  await p.goto('http://127.0.0.1:4173/reservations', { waitUntil: 'networkidle0', timeout: 90000 })
  await new Promise((r) => setTimeout(r, 900))
  await p.evaluate(() => {
    const input = document.querySelector('#date')
    if (!input) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setter.call(input, new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10))
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await new Promise((r) => setTimeout(r, 300))
  await clickByText(p, 'continue|next|التالي|متابعة')
  await new Promise((r) => setTimeout(r, 700))
  await clickByText(p, 'continue|next|التالي|متابعة')
  await new Promise((r) => setTimeout(r, 900))
  await p.evaluate(() => window.scrollTo({ top: 430, behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 400))
  await p.screenshot({ path: `${OUT}/party-${lang}.jpg`, type: 'jpeg', quality: 92 })

  if (lang === 'en') {
    await p.goto('http://127.0.0.1:4173/experience?party=10#private-enquiry', { waitUntil: 'networkidle0', timeout: 90000 })
    await new Promise((r) => setTimeout(r, 900))
    await p.evaluate(() => document.querySelector('#private-enquiry')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await new Promise((r) => setTimeout(r, 500))
    await p.type('#pe-name', 'Gamal Ellithy')
    await p.type('#pe-email', 'table@example.com')
    await p.type('#pe-phone', '+1 555 0142')
    await p.evaluate(() => {
      const input = document.querySelector('#pe-date')
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setter.call(input, new Date(Date.now() + 9 * 864e5).toISOString().slice(0, 10))
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.dispatchEvent(new Event('change', { bubbles: true }))
      document.querySelector('#private-enquiry input[type=checkbox]').click()
    })
    await new Promise((r) => setTimeout(r, 300))
    await clickByText(p, 'send the enquiry')
    await new Promise((r) => setTimeout(r, 900))
    await p.evaluate(() => document.querySelector('#private-enquiry')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await new Promise((r) => setTimeout(r, 500))
    await p.screenshot({ path: `${OUT}/enquiry-sent.jpg`, type: 'jpeg', quality: 92 })
  }
  await p.close()
}
await b.close()
console.log('shots done', JSON.stringify(errs.slice(0, 5)))
