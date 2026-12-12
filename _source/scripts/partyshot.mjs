import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb'] })
const errs = []
const clickText = async (p, src) => p.evaluate((s) => {
  const rx = new RegExp(s, 'i')
  const el = [...document.querySelectorAll('button, a')].find((n) => rx.test((n.textContent || '').trim()))
  if (el) { el.click(); return true }
  return false
}, src)
for (const lang of ['en', 'ar']) {
  const p = await b.newPage()
  p.on('pageerror', (e) => errs.push(`${lang} ${e.message}`))
  await p.evaluateOnNewDocument((l) => localStorage.setItem('cinder.locale', l), lang)
  await p.setViewport({ width: 1440, height: 900 })
  await p.goto('http://127.0.0.1:4173/reservations', { waitUntil: 'networkidle0', timeout: 90000 })
  await new Promise((r) => setTimeout(r, 800))
  await p.evaluate(() => {
    const input = document.querySelector('#date')
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setter.call(input, new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10))
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await new Promise((r) => setTimeout(r, 250))
  await clickText(p, 'continue|next|التالي|متابعة')
  await new Promise((r) => setTimeout(r, 700))
  await clickText(p, '^19:30$')
  await new Promise((r) => setTimeout(r, 300))
  await clickText(p, 'continue|next|التالي|متابعة')
  await new Promise((r) => setTimeout(r, 900))
  await p.evaluate(() => window.scrollTo({ top: 470, behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 400))
  await p.screenshot({ path: `/downloads/review4/party-${lang}.jpg`, type: 'jpeg', quality: 92 })
  const step = await p.evaluate(() => document.body.innerText.match(/Step \d of 5|الخطوة \d+ من ٥/)?.[0] ?? 'unknown')
  console.log(lang, step)
  await p.close()
}
await b.close()
console.log('errors', JSON.stringify(errs.slice(0, 3)))
