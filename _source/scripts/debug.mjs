import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.goto('http://127.0.0.1:4173/menu', { waitUntil: 'networkidle0' })
await new Promise(r=>setTimeout(r,1200))
const info = await page.evaluate(() => {
  const tags = [...document.querySelectorAll('[data-reveal],[data-mask],[data-lines]')]
  return { total: tags.length, sample: tags.slice(0, 8).map(el => ({
      attr: el.hasAttribute('data-reveal') ? 'reveal' : el.hasAttribute('data-mask') ? 'mask' : 'lines',
      inline: el.getAttribute('style')?.slice(0, 50) ?? null,
      opacity: getComputedStyle(el).opacity,
      top: Math.round(el.getBoundingClientRect().top) })) }
})
console.log('MENU', JSON.stringify(info))
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' })
await new Promise(r=>setTimeout(r,800))
const before = await page.evaluate(() => {
  const all = [...document.querySelectorAll('[data-reveal]')]
  const links = all.filter(el => el.tagName === 'A')
  return { revealCount: all.length, linkCount: links.length, links: links.slice(0,4).map(l => ({ inline: l.getAttribute('style')?.slice(0,40) ?? null, opacity: getComputedStyle(l).opacity, top: Math.round(l.getBoundingClientRect().top) })) }
})
console.log('HOME before', JSON.stringify(before))
await page.evaluate(async () => {
  const h = document.body.scrollHeight
  for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) }
  window.scrollTo(0,0)
})
await new Promise(r=>setTimeout(r,1200))
const after = await page.evaluate(() => {
  const links = [...document.querySelectorAll('a[data-reveal]')]
  const masks = [...document.querySelectorAll('[data-mask]')]
  return { links: links.slice(0,4).map(l => ({ inline: l.getAttribute('style')?.slice(0,40) ?? null, opacity: getComputedStyle(l).opacity })),
    masks: masks.slice(0,4).map(m => ({ clip: getComputedStyle(m).clipPath, inline: m.getAttribute('style')?.slice(0,50) ?? null })) }
})
console.log('HOME after', JSON.stringify(after))
await browser.close()
