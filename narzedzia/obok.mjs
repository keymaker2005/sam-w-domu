// Skleja kilka zrzutów obok siebie: node narzedzia/obok.mjs wynik.png wysokość plik1 plik2 …
import sharp from "sharp"; const [, , out, maxH, ...pl] = process.argv; const SZ = +(process.env.SZ || 480);
const t = await Promise.all(pl.map(async (p) => { let b = await sharp(p).resize({ width: SZ }).png().toBuffer({ resolveWithObject: true }); if (b.info.height > +maxH) b = await sharp(b.data).extract({ left: 0, top: 0, width: SZ, height: +maxH }).png().toBuffer({ resolveWithObject: true }); return b; })); const h = Math.max(...t.map((x) => x.info.height));
await sharp({ create: { width: t.length * (SZ + 14), height: h, channels: 3, background: "#888" } }).composite(t.map((x, i) => ({ input: x.data, left: i * (SZ + 14), top: 0 }))).png().toFile(out);
