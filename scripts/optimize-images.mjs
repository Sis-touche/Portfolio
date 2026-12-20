import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

// Utilisation : node scripts/optimize-images.mjs [dossier] [largeur max]
const ROOT = process.argv[2] ?? 'src/assets';
const MAX_WIDTH = Number(process.argv[3] ?? 1600);
const QUALITY = 80;          // qualité WebP
const MIN_SIZE = 150 * 1024; // on ne touche que les fichiers > 150 Ko
const EXT = new Set(['.png', '.jpg', '.jpeg', '.jfif']);

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

// function* walk(p) {
//   if (fs.statSync(p).isFile()) {
//     yield p;
//     return;
//   }
//   for (const entry of fs.readdirSync(p, { withFileTypes: true })) {
//     const full = path.join(p, entry.name);
//     if (entry.isDirectory()) yield* walk(full);
//     else yield full;
//   }
// }

if (!fs.existsSync(ROOT)) {
  console.error(`Dossier introuvable : ${ROOT}`);
  process.exit(1);
}

let totalBefore = 0;
let totalAfter = 0;

for (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (!EXT.has(ext)) continue;

  const sizeBefore = fs.statSync(file).size;
  if (sizeBefore < MIN_SIZE) continue;

  const out = file.slice(0, -ext.length) + '.webp';

  await sharp(file)
    .rotate() // respecte l'orientation des photos
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);

  const sizeAfter = fs.statSync(out).size;
  totalBefore += sizeBefore;
  totalAfter += sizeAfter;

  console.log(
    `${path.relative(process.cwd(), file)} : ` +
      `${(sizeBefore / 1024).toFixed(0)} Ko -> ${(sizeAfter / 1024).toFixed(0)} Ko`,
  );
}

console.log(
  `\nTotal : ${(totalBefore / 1048576).toFixed(1)} Mo -> ${(totalAfter / 1048576).toFixed(1)} Mo`,
);