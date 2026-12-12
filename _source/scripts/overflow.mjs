import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] })
const lang = (process.argv[2] ?? 'en')
const p = await b.newPage()
if (lang === 'ar') await p.evaluateOnNewDocument(() => localStorage.setItem('cinder.locale', 'ar'))
const routes = ['/', '/menu', '/menu/ember-roasted-chicken', '/story', '/people', '/experience', '/reservations', '/visit']
const bad = []
const errs = []
p.on('pageerror', e => errs.push(e.message))
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
for (const w of [360, 390, 768, 1024, 1440, 1920]) {
  await p.setViewport({ width: w, height: 900 })
  for (const r of routes) {
    await p.goto('http://127.0.0.1:4173' + r, { waitUntil: 'networkidle0' })
    const res = await p.evaluate(() => ({ s: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }))
    if (res.s > res.c + 1) bad.push(`${w}px ${r} ${res.s}>${res.c}`)
  }
}
await b.close()
console.log('overflow:', bad.length ? JSON.stringify(bad) : 'none')
console.log('errors:', errs.length ? JSON.stringify(errs.slice(0,5)) : 'none')
