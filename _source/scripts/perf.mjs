import puppeteer from 'puppeteer-core'
const lang = process.argv[2] ?? 'en'
const which = process.argv[3] ?? 'desktop'
const vp = which === 'mobile'
  ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
  : { width: 1440, height: 900, deviceScaleFactor: 1 }
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb'] })
const p = await b.newPage()
if (lang === 'ar') await p.evaluateOnNewDocument(() => localStorage.setItem('cinder.locale', 'ar'))
await p.setViewport(vp)
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0', timeout: 90000 })
await p.evaluate(async () => { await document.fonts.ready })
await new Promise((r) => setTimeout(r, 1800))
const res = await p.evaluate(async () => {
  const deltas = []
  let last = performance.now()
  const max = document.documentElement.scrollHeight - window.innerHeight
  const dur = 7000
  await new Promise((resolve) => {
    const t0 = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur)
      window.scrollTo(0, t * max)
      deltas.push(now - last)
      last = now
      if (t < 1) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  })
  deltas.shift()
  const s = [...deltas].sort((a, b) => a - b)
  const q = (x) => s[Math.floor(x * (s.length - 1))]
  return {
    frames: deltas.length,
    avgMs: +(deltas.reduce((a, b) => a + b, 0) / deltas.length).toFixed(1),
    p50: +q(0.5).toFixed(1),
    p95: +q(0.95).toFixed(1),
    worst: +s[s.length - 1].toFixed(1),
    over32ms: deltas.filter((d) => d > 32).length,
    over50ms: deltas.filter((d) => d > 50).length,
  }
})
await b.close()
console.log(lang, which, JSON.stringify(res))
