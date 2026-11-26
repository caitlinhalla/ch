// Regenerates the portrait in modern formats from public/images/ch.png.
// Run with `make portrait` after replacing that file. (public/ch.png is the
// favicon artwork, not the portrait.) Writes a 1x (208px) and 2x (416px)
// square crop of each format. Images are never enlarged, so a source smaller
// than 416px gives a 2x file no sharper than the 1x one: use a 416px+ photo.
import sharp from "sharp"

const src = "public/images/ch.png"
const { width, height } = await sharp(src).metadata()
if (Math.min(width, height) < 416) {
  console.warn(`Source is ${width}x${height}; use a 416px+ square photo for sharp results on high-density screens.`)
}

for (const [suffix, size] of [["", 208], ["@2x", 416]]) {
  const img = sharp(src).resize(size, size, { fit: "cover", position: "attention", withoutEnlargement: true })
  await img.clone().avif({ quality: 60 }).toFile(`public/images/ch${suffix}.avif`)
  await img.clone().webp({ quality: 80 }).toFile(`public/images/ch${suffix}.webp`)
}
console.log("Portrait images written to public/images/")
