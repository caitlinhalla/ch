// Regenerates the responsive portrait images from the 1024px source.
// Run with `make portrait` after replacing public/ch.png.
import sharp from "sharp"

const src = "public/ch.png"
for (const width of [200, 400]) {
  const img = sharp(src).resize(width, width)
  await img.clone().avif({ quality: 55 }).toFile(`public/images/ch-${width}.avif`)
  await img.clone().webp({ quality: 75 }).toFile(`public/images/ch-${width}.webp`)
  await img.clone().png({ compressionLevel: 9, palette: false }).toFile(`public/images/ch-${width}.png`)
}
console.log("Portrait images written to public/images/")
