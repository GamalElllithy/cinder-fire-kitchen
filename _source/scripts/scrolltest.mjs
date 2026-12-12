import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] })
const p = await b.newPage()
await p.setViewport({ width: 1440, height: 900 })
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' })
await new Promise(r=>setTimeout(r,900))
console.log('scrollHeight', await p.evaluate(() => document.body.scrollHeight))
await p.evaluate(() => window.scrollTo(0, 4000))
await new Promise(r=>setTimeout(r,700))
console.log('scrollY after scrollTo 4000 =', await p.evaluate(() => window.scrollY))
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await new Promise(r=>setTimeout(r,900))
const res = await p.evaluate(() => {
  const links=[...document.querySelectorAll('a[data-reveal]')]
  const masks=[...document.querySelectorAll('[data-mask]')]
  return { y: window.scrollY,
    linkOpacity: links.slice(0,4).map(l=>getComputedStyle(l).opacity),
    maskClip: masks.slice(0,6).map(m=>getComputedStyle(m).clipPath) }
})
console.log(JSON.stringify(res))
await b.close()
