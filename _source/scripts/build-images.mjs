import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const outDir = path.join(root, 'public/images')
await fs.mkdir(outDir, { recursive: true })
const src = path.join(root, '.sources')
await fs.mkdir(src, { recursive: true })

const manifest = JSON.parse(await fs.readFile(path.join(root, 'scripts/images.json'), 'utf8'))
const all = [...manifest.hero, ...manifest.dishes]

const vignette = (opacity, vw, vh) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="0 0 1000 1000" preserveAspectRatio="none">
     <defs><radialGradient id="v" cx="50%" cy="46%" r="72%">
       <stop offset="45%" stop-color="#fff"/>
       <stop offset="100%" stop-color="rgb(${Math.round(255 * (1 - opacity))},${Math.round(255 * (1 - opacity))},${Math.round(255 * (1 - opacity))})"/>
     </radialGradient></defs>
     <rect width="1000" height="1000" fill="url(#v)"/>
   </svg>`)

const report = []
for (const [slug, id, widths, vig] of all) {
  const rawPath = path.join(src, `${slug}.jpg`)
  try { await fs.access(rawPath) } catch {
    let ok = false
    for (const ext of ['jpeg', 'png']) {
      const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=2200`
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (res.ok) {
        await fs.writeFile(rawPath, Buffer.from(await res.arrayBuffer()))
        ok = true
        break
      }
    }
    if (!ok) throw new Error(`${slug} fetch failed`)
  }
  const base = sharp(rawPath).rotate()
  const meta = await base.metadata()
  let pipeline = sharp(rawPath).rotate()
    .modulate({ saturation: 0.88, brightness: 0.97 })
    .linear(1.07, -9)
    .recomb([[1.03, 0.01, 0.0], [0.005, 1.0, 0.0], [0.0, 0.0, 0.965]])
  const graded = await pipeline.toBuffer()
  for (const w of widths) {
    const resized = await sharp(graded).resize({ width: w, withoutEnlargement: true }).toBuffer({ resolveWithObject: true })
    const { width, height } = resized.info
    let bufOut = resized.data
    if (vig > 0) {
      bufOut = await sharp(resized.data)
        .composite([{ input: vignette(vig, width, height), blend: 'multiply' }])
        .toBuffer()
    }
    const file = path.join(outDir, `${slug}-${width}.webp`)
    const buf = await sharp(bufOut).webp({ quality: 74, effort: 5 }).toBuffer()
    await fs.writeFile(file, buf)
    report.push({ slug, w: width, kb: Math.round(buf.length / 1024) })
  }
}
const total = report.reduce((a, r) => a + r.kb, 0)
await fs.writeFile(path.join(root, 'scripts/image-report.json'), JSON.stringify(report, null, 1))
console.log(`built ${report.length} files, ${(total / 1024).toFixed(2)} MB total`)
const biggest = [...report].sort((a, b) => b.kb - a.kb).slice(0, 6)
console.log('largest:', biggest.map((b) => `${b.slug}@${b.w}=${b.kb}kb`).join(' '))
