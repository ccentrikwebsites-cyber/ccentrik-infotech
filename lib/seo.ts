import type { Metadata } from "next";
import { services, posts, pillars } from "./content";
import { products } from "./products";
import { storyImages, uniqueImage } from "./editorial-images";

// Set this to the final public origin before deployment; never derive canonicals from request headers.
const configured = process.env.NEXT_PUBLIC_SITE_URL || "https://ccentrik.com";
export const siteUrl = new URL(configured).origin;
export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString();
export const organizationId = `${siteUrl}/#organization`;

export type SeoPage = { path: string; title: string; description: string; kind?: "Article" | "Service" | "SoftwareApplication"; image?: string; date?: string };
export const seoPages: SeoPage[] = [
  { path: "/", title: "SAP Consulting, S/4HANA, BTP & AI Solutions", description: "Ccentrik helps enterprises implement and migrate SAP, integrate applications with BTP, and run reliable systems with AMS. Explore our services and business software." },
  { path: "/about-us", title: "About Ccentrik | SAP Consulting & Enterprise Delivery", description: "Meet Ccentrik: SAP consultants and developers connecting business understanding with implementation, integration and ongoing enterprise support." },
  { path: "/our-team", title: "Our Team | SAP Consultants, Developers & Delivery", description: "Explore how Ccentrik's functional consultants, engineers and delivery teams work together on SAP implementation, integration and application support." },
  { path: "/careers", title: "SAP Consulting & Development Careers", description: "Explore careers at Ccentrik, life with our team and current opportunities in SAP consulting and development. View open roles and application details." },
  { path: "/our-services", title: "SAP Services | Implementation, Migration, BTP & AMS", description: "Explore Ccentrik's SAP implementation, S/4HANA upgrades and migration, AMS, staff augmentation, system integration and digital transformation services." },
  { path: "/products", title: "Business Software | Sellora CRM, Velo HR & Resolved ITSM", description: "Discover Sellora for sales and customer engagement, Velo for recruitment and HR, and Resolved for IT service management. Find the right tool for your team." },
  { path: "/industries-we-serve", title: "SAP Industry Solutions | Retail, Energy & Manufacturing", description: "SAP consulting for retail, energy and utilities, chemicals and agriculture, real estate and manufacturing. Connect enterprise systems with your industry needs." },
  { path: "/sustainability", title: "Sustainability | People, Planet & Responsible Technology", description: "Explore Ccentrik's People, Planet and Product approach: workplace wellbeing, tree planting and thoughtful use of SAP and cloud technology." },
  { path: "/insights", title: "SAP Insights, Automation & Enterprise Perspectives", description: "Read Ccentrik perspectives on SAP finance, business process automation, innovation and community initiatives, with practical ideas for enterprise teams." },
  { path: "/contact-us", title: "Contact Ccentrik | SAP Consulting in Noida, India", description: "Discuss SAP implementation, migration, BTP, AMS or business software with Ccentrik. Email reachus@ccentrik.com or find our Sector 63, Noida office details." },
  ...services.map(s => ({ path: `/services/${s.slug}`, title: `SAP ${s.title}`, description: s.intro, kind: "Service" as const })),
  ...products.map(p => ({ path: `/products/${p.slug}`, title: `${p.name} | ${p.category}`, description: p.intro, kind: "SoftwareApplication" as const })),
  ...posts.map(p => ({ path: `/insights/${p.slug}`, title: p.title, description: p.summary, kind: "Article" as const, image: uniqueImage(`article-${storyImages[p.slug]}`), date: p.publishedAt })),
  ...pillars.map(p => ({ path: `/${p.slug}`, title: `${p.title} | ${p.sub}`, description: p.text })),
];

export function pageMetadata(path: string): Metadata {
  const page = seoPages.find(p => p.path === path);
  if (!page) return { robots: { index: false, follow: false } };
  const title = `${page.title} | Ccentrik`;
  const image = { url: `/social-preview?path=${encodeURIComponent(path)}`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title }, description: page.description,
    alternates: { canonical: path },
    openGraph: { title, description: page.description, url: path, siteName: "Ccentrik", locale: "en_IN", type: page.kind === "Article" ? "article" : "website", images: [image], ...(page.date ? { publishedTime: page.date, authors: ["Ccentrik"] } : {}) },
    twitter: { card: "summary_large_image", title, description: page.description, images: [image] },
  };
}

export function pageGraph(path: string) {
  const p = seoPages.find(page => page.path === path);
  if (!p) return [];
  const url = absoluteUrl(path);
  const parent = path.startsWith("/services/") ? "/our-services" : path.startsWith("/products/") ? "/products" : path.startsWith("/insights/") ? "/insights" : pillars.some(item => path === `/${item.slug}`) ? "/sustainability" : undefined;
  const crumbs = [{ name: "Home", item: absoluteUrl("/") }, ...(parent ? [{ name: seoPages.find(item => item.path === parent)!.title, item: absoluteUrl(parent) }] : []), ...(path === "/" ? [] : [{ name: p.title, item: url }])];
  const graph: Record<string, unknown>[] = [{ "@type": "WebPage", "@id": `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: "en", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": organizationId }, breadcrumb: { "@id": `${url}#breadcrumb` } }, { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })) }];
  if (p.kind === "Service") graph.push({ "@type": "Service", "@id": `${url}#service`, name: p.title, description: p.description, url, provider: { "@id": organizationId }, mainEntityOfPage: { "@id": `${url}#webpage` } });
  if (p.kind === "SoftwareApplication") graph.push({ "@type": "SoftwareApplication", "@id": `${url}#software`, name: products.find(item => path.endsWith(item.slug))!.name, description: p.description, applicationCategory: "BusinessApplication", url, provider: { "@id": organizationId } });
  if (p.kind === "Article") graph.push({ "@type": "Article", "@id": `${url}#article`, headline: p.title, description: p.description, datePublished: p.date, image: absoluteUrl(p.image!), author: { "@type": "Organization", "@id": organizationId, name: "Ccentrik", url: absoluteUrl("/about-us") }, publisher: { "@id": organizationId }, mainEntityOfPage: { "@id": `${url}#webpage` } });
  return graph;
}
