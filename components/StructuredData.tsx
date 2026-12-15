import { absoluteUrl, organizationId, pageGraph, siteUrl } from "@/lib/seo";

function JsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export function SiteStructuredData() {
  return <JsonLd value={{ "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": organizationId, name: "Ccentrik", legalName: "Ccentrik Infotech Pvt. Ltd.", url: siteUrl, logo: absoluteUrl("/ccentrik-leaf-logo.png"), email: "reachus@ccentrik.com", sameAs: ["https://www.linkedin.com/company/ccentrikinfotech/", "https://www.youtube.com/@Ccentrik-infotech", "https://www.instagram.com/ccentrikinfotech/"], description: "SAP consulting, implementation, integration and managed services.", address: { "@type": "PostalAddress", streetAddress: "G-18, Chotpur Colony, G Block, Sector 63", addressLocality: "Noida", addressRegion: "Uttar Pradesh", postalCode: "201309", addressCountry: "IN" } },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Ccentrik", publisher: { "@id": organizationId }, inLanguage: "en" },
  ] }} />;
}

export default function StructuredData({ path }: { path: string }) {
  return <JsonLd value={{ "@context": "https://schema.org", "@graph": pageGraph(path) }} />;
}
