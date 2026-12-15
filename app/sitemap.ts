import type { MetadataRoute } from "next";
import { absoluteUrl, seoPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Do not invent modification dates: article publication is not a last-modified date.
  return seoPages.map(page => ({ url: absoluteUrl(page.path), ...(page.image ? { images: [absoluteUrl(page.image)] } : {}) }));
}
