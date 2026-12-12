import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars','--force-color-profile=srgb'] })
const p = await b.newPage()
await p.setViewport({ width: 1600, height: 1200, deviceScaleFactor: 2 })
for (const name of ['structure','direction']) {
  await p.goto(`http://127.0.0.1:4180/sheets/${name}.html`, { waitUntil: 'networkidle0' })
  await p.evaluate(async () => { await document.fonts.ready })
  await new Promise(r=>setTimeout(r,600))
  await p.screenshot({ path: `/downloads/cinder-shots/${name}.png`, fullPage: true })
  console.log('sheet', name)
}
await b.close()
