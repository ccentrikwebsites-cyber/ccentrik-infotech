import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';

const origin = process.argv[2] || 'http://localhost:3022';
const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, 26, 'All public pages must be in the sitemap');
const titles = new Set();
const descriptions = new Set();
const imageUse = new Map();
const localImages = new Set();
for (const canonical of urls) {
  const path = new URL(canonical).pathname;
  const res = await fetch(`${origin}${path}`);
  assert.equal(res.status, 200, path);
  const html = await res.text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `Missing/duplicate title: ${path}`);
  assert.ok(description && !descriptions.has(description), `Missing/duplicate description: ${path}`);
  titles.add(title); descriptions.add(description);
  const canonicalTag = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonicalTag && new URL(canonicalTag).href, new URL(canonical).href, `Wrong canonical: ${path}`);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `Expected one h1: ${path}`);
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), `Missing Twitter card: ${path}`);
  assert.ok(html.includes('property="og:image"'), `Missing social preview: ${path}`);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  assert.ok(graphs.some(g => g['@graph']?.some(n => n['@type'] === 'Organization')), `Missing Organization: ${path}`);
  assert.ok(graphs.some(g => g['@graph']?.some(n => n['@type'] === 'BreadcrumbList')), `Missing breadcrumbs: ${path}`);
  for (const tag of html.matchAll(/<img\b[^>]+>/g)) {
    let src = tag[0].match(/\bsrc="([^"]+)"/)?.[1];
    if (!src) continue;
    if (src.startsWith('/_next/image?')) src = new URL(`${origin}${src.replaceAll('&amp;', '&')}`).searchParams.get('url');
    if (!src?.startsWith('/')) continue;
    localImages.add(src);
    if (!src.startsWith('/img/') || src.includes('/products/') || src.includes('/aayra/') || src.includes("joule")) continue;
    if (!imageUse.has(src)) imageUse.set(src, new Set());
    imageUse.get(src).add(path);
  }
}
for (const src of localImages) assert.ok(fs.existsSync(`public${src}`), `Missing image: ${src}`);
const duplicateEditorial = [...imageUse].filter(([,paths]) => paths.size > 1).map(([image,paths]) => ({ image, pages: [...paths] }));
assert.equal(duplicateEditorial.length, 0, JSON.stringify(duplicateEditorial));
const assets = JSON.parse(fs.readFileSync('assets/unique-image-prompts.json', 'utf8'));
const hashes = assets.map(a => crypto.createHash('sha256').update(fs.readFileSync(a.output)).digest('hex'));
assert.equal(new Set(hashes).size, assets.length, 'Generated images must have distinct content');
for (const asset of assets) assert.ok(localImages.has(`/img/unique/${asset.name}.webp`), `Unused generated image: ${asset.name}`);
for (const path of ['/robots.txt','/llms.txt']) assert.equal((await fetch(`${origin}${path}`)).status, 200, path);
const robots = await (await fetch(`${origin}/robots.txt`)).text();
assert.ok(robots.includes('OAI-SearchBot') && robots.includes('sitemap.xml'));
for (const path of ['/', '/our-services', '/products/itsm']) {
  const response = await fetch(`${origin}/social-preview?path=${encodeURIComponent(path)}`);
  assert.equal(response.status, 200, `Social preview ${path}`);
  assert.ok(response.headers.get('content-type')?.startsWith('image/'));
}
assert.equal((await fetch(`${origin}/this-page-does-not-exist`)).status, 404);
const summary = { pages: urls.length, uniqueTitles: titles.size, uniqueDescriptions: descriptions.size, localImages: localImages.size, generatedImages: assets.length, duplicateEditorialImages: duplicateEditorial.length, socialPreviewsChecked: 3, unknownRoute: 404 };
fs.mkdirSync('artifacts/seo', { recursive: true });
fs.writeFileSync('artifacts/seo/audit.json', JSON.stringify(summary, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
