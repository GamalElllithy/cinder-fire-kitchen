import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'] })
for (const lang of ['en', 'ar']) {
  const p = await b.newPage()
  await p.evaluateOnNewDocument((l) => localStorage.setItem('cinder.locale', l), lang)
  await p.setViewport({ width: 1440, height: 900 })
  await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 90000 })
  await new Promise((r) => setTimeout(r, 1200))
  const box = await p.evaluate(() => {
    const rail = document.querySelector('.rail')
    rail.scrollIntoView({ block: 'center', behavior: 'instant' })
    const r = rail.getBoundingClientRect()
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, before: rail.scrollLeft }
  })
  await new Promise((r) => setTimeout(r, 400))
  const before = await p.evaluate(() => document.querySelector('.rail').scrollLeft)
  await p.mouse.move(box.x, box.y)
  await p.mouse.down()
  for (let i = 1; i <= 10; i += 1) {
    await p.mouse.move(box.x - i * 30, box.y)
    await new Promise((r) => setTimeout(r, 16))
  }
  await p.mouse.up()
  await new Promise((r) => setTimeout(r, 500))
  const after = await p.evaluate(() => document.querySelector('.rail').scrollLeft)
  const snap = await p.evaluate(() => getComputedStyle(document.querySelector('.rail')).scrollSnapType)
  console.log(lang, JSON.stringify({ before, after, moved: Math.abs(after - before) > 40, snapAfterDrag: snap }))
  await p.close()
}
await b.close()
