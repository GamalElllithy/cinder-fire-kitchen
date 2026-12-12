import puppeteer from 'puppeteer-core'
import fs from 'node:fs/promises'

const BASE = 'http://127.0.0.1:4173'
const which = process.argv[2] ?? 'desktop'
const langArg = (process.argv.find((a) => a.startsWith('--lang=')) ?? '--lang=en').split('=')[1]
const cfg = which === 'desktop'
  ? { width: 1440, height: 900, scale: 1, seconds: 42, out: `/tmp/vid-desktop-${langArg}` }
  : { width: 390, height: 844, scale: 2, seconds: 42, out: `/tmp/vid-mobile-${langArg}` }

await fs.rm(cfg.out, { recursive: true, force: true })
await fs.mkdir(cfg.out, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', '--autoplay-policy=no-user-gesture-required'],
})
const page = await browser.newPage()
await page.setViewport({ width: cfg.width, height: cfg.height, deviceScaleFactor: cfg.scale, isMobile: which === 'mobile', hasTouch: which === 'mobile' })
if (langArg === 'ar') await page.evaluateOnNewDocument(() => localStorage.setItem('cinder.locale', 'ar'))
await page.goto(`${BASE}/`, { waitUntil: 'networkidle0', timeout: 90000 })
await page.evaluate(async () => {
  await document.fonts.ready
  const imgs = [...document.images]
  imgs.forEach((i) => { i.loading = 'eager' })
  await Promise.all(imgs.map((i) => i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r })))
})
await new Promise((r) => setTimeout(r, 1200))

const client = await page.createCDPSession()
await client.send('Page.startScreencast', {
  format: 'jpeg',
  quality: 86,
  maxWidth: cfg.width * cfg.scale,
  maxHeight: cfg.height * cfg.scale,
  everyNthFrame: 1,
})

const frames = []
let n = 0
client.on('Page.screencastFrame', async ({ data, sessionId, metadata }) => {
  frames.push({ data, ts: metadata.timestamp })
  n += 1
  try { await client.send('Page.screencastFrameAck', { sessionId }) } catch { /* closed */ }
})

// smooth eased scroll from hero to footer
await page.evaluate(async (seconds) => {
  const max = document.body.scrollHeight - window.innerHeight
  const start = performance.now()
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  await new Promise((resolve) => {
    const step = (now) => {
      const t = Math.min(1, (now - start) / (seconds * 1000))
      window.scrollTo({ top: ease(t) * max, behavior: 'instant' })
      if (t < 1) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  })
}, cfg.seconds)

await new Promise((r) => setTimeout(r, 900))
await client.send('Page.stopScreencast').catch(() => {})
await browser.close()

let i = 0
for (const f of frames) {
  i += 1
  await fs.writeFile(`${cfg.out}/frame${String(i).padStart(5, '0')}.jpg`, Buffer.from(f.data, 'base64'))
}
const dur = frames.length > 1 ? frames[frames.length - 1].ts - frames[0].ts : cfg.seconds
const fps = Math.max(8, Math.min(30, (frames.length - 1) / dur))
await fs.writeFile(`${cfg.out}/meta.json`, JSON.stringify({ count: frames.length, dur, fps }, null, 1))
console.log(which, 'frames', frames.length, 'duration', dur.toFixed(1), 'fps', fps.toFixed(2))
