import fs from 'node:fs';
import sharp from 'sharp';
const assets = JSON.parse(fs.readFileSync('assets/unique-image-prompts.json', 'utf8'));
fs.mkdirSync('public/img/unique', { recursive: true });
for (const asset of assets) {
  if (!fs.existsSync(asset.output)) await sharp(asset.source).rotate().resize({ width: 1536, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(asset.output);
}
console.log(`Prepared ${assets.length} unique WebP images.`);
