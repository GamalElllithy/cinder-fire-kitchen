import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'] })
const p = await b.newPage()
await p.setViewport({ width: 1440, height: 900 })
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 90000 })
await new Promise((r) => setTimeout(r, 2500))
const diag = await p.evaluate(() => {
  const masks = [...document.querySelectorAll('[data-mask]')]
  return {
    maskCount: masks.length,
    masksHidden: masks.filter((m) => (getComputedStyle(m).clipPath || '').includes('100%')).length,
    docHeight: document.body.scrollHeight,
  }
})
console.log('diag', JSON.stringify(diag))
await p.evaluate(() => {
  const el = [...document.querySelectorAll('section')].find((s) => /hands/i.test(s.textContent || ''))
  el.scrollIntoView({ block: 'start', behavior: 'instant' })
})
await new Promise((res) => setTimeout(res, 2200))
const after = await p.evaluate(() => {
  const el = [...document.querySelectorAll('section')].find((s) => /hands/i.test(s.textContent || ''))
  return [...el.querySelectorAll('[data-mask]')].map((m) => getComputedStyle(m).clipPath)
})
console.log('after', JSON.stringify(after))
await b.close()
