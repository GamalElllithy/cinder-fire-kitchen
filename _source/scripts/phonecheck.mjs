import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'] })
const p = await b.newPage()
await p.evaluateOnNewDocument(() => localStorage.setItem('cinder.locale', 'ar'))
await p.setViewport({ width: 1440, height: 900 })
await p.goto('http://127.0.0.1:4173/experience', { waitUntil: 'networkidle0', timeout: 90000 })
await new Promise((r) => setTimeout(r, 1200))
const info = await p.evaluate(() => {
  const el = document.querySelector('#pe-phone')
  const cs = getComputedStyle(el)
  const r = el.getBoundingClientRect()
  return { placeholder: el.placeholder, dir: el.dir, textAlign: cs.textAlign, color: cs.color, w: Math.round(r.width), h: Math.round(r.height) }
})
console.log(JSON.stringify(info))
await b.close()
