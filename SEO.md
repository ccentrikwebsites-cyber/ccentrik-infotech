# Search and AI discoverability

`lib/seo.ts` is the public page registry. All 26 public routes have individual titles, descriptions, canonical URLs, Open Graph / Twitter cards and server-rendered JSON-LD. Organization details come from the visible contact page and footer. Service, software and article entities use the existing page content. Article publication dates are retained; modification dates, reviews, prices and job availability are not invented.

`/sitemap.xml` lists the public pages. `/robots.txt` permits public pages, including OAI-SearchBot and PerplexityBot, while excluding API paths. This is a crawler preference, not API access control. `/llms.txt` is a convenience directory linking back to factual public sources; it is not a recognized ranking guarantee. `/social-preview?path=/our-services` produces a page-specific 1200 × 630 social card.

## Before publishing

Set `NEXT_PUBLIC_SITE_URL` to the actual final HTTPS origin (default: `https://ccentrik.com`). Rebuild after changing it. Match the hosting redirects to that canonical origin; redirect alternate www/non-www and HTTP variants at the host. Keep staging behind authentication or apply a staging-wide noindex policy. Never publish staging pages with production indexing enabled.

After deployment, verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, inspect representative URLs and check real crawl/index status. If a CDN or firewall is used, verify it allows legitimate search crawlers and OAI-SearchBot. Monitor search queries, clicks and qualified enquiries; neither a crawl allowance nor schema guarantees ranking or AI recommendations. No account submissions or deployments were performed by this code change.

Improve visibility through original expert articles, approved client examples with evidence, useful implementation detail and accurate company information. Avoid keyword stuffing, hidden recommendation instructions, artificial backlinks or made-up metrics.

## Editorial images

51 individual images were generated with the built-in image_gen tool and saved as optimized WebP assets under `public/img/unique/`. The complete final prompt set and source files are recorded in `assets/unique-image-prompts.json`; `scripts/prepare-unique-media.mjs` performs the optimization. New images are illustrative, not photographs of actual staff, clients, events or premises. Existing brand identities, actual event media and product dashboard previews remain authentic to their existing purpose. Enlarging a preview uses the same source as its thumbnail.

Homepage cards, listing cards and article/service detail images use separate artwork. Repeated decorative CTA backgrounds and redundant service-tab photos were removed. Actual dental-camp videos and plantation gallery remain on their dedicated People and Planet pages, linked from Sustainability; the Diwali gallery remains on Sustainability. Related pillar links use text cards to avoid repeating the pillar artwork.

## Verification

Run `npm run build` and `npx tsc --noEmit --incremental false`. To avoid disturbing an active development output, use an isolated `BUILD_DIR` for build and start. With that production server running, run `node scripts/audit-seo.mjs http://localhost:3022`. The audit checks all sitemap pages, unique metadata, canonical URLs, one H1 per route, parsed JSON-LD, local asset existence, distinct generated image hashes, cross-page editorial image reuse, crawler files, social image responses and a genuine 404. Product screenshots, logos and the expanded lightbox view are identity/product references rather than decorative editorial reuse.

## Official sources

- [Google: optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)

These sources guide crawlability, factual content and structured data. They do not promise placement or endorsement.
