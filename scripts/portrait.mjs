// Regenerates the portrait in modern formats from public/images/ch.png.
// Run with `make portrait` after replacing that file. (public/ch.png is the
// favicon artwork, not the portrait.) The source is 200px; replace it with a
// 400px+ photo for sharper results on high-density screens.
import sharp from "sharp"

const src = "public/images/ch.png"
const img = sharp(src)
await img.clone().avif({ quality: 60 }).toFile("public/images/ch.avif")
await img.clone().webp({ quality: 80 }).toFile("public/images/ch.webp")
console.log("Portrait images written to public/images/")
