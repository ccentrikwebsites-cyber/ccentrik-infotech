import { absoluteUrl, seoPages } from "@/lib/seo";

// A convenience directory, not a ranking signal or a replacement for indexable pages.
export function GET() {
  const text = ["# Ccentrik", "", "> SAP consulting, implementation, migration, BTP integration and application management services. Business software: Sellora (CRM), Velo (recruitment and HR), Resolved (ITSM).", "", "Contact: reachus@ccentrik.com. Office: G-18, Chotpur Colony, G Block, Sector 63, Noida, Uttar Pradesh 201309, India.", "", "## Public source pages", "", ...seoPages.map(p => `- [${p.title}](${absoluteUrl(p.path)}): ${p.description}`), "", "Generated editorial imagery is illustrative. Current job availability is shown on the Careers page. Product pricing and engagement scope require an enquiry; this directory does not imply prices, certifications or guaranteed business outcomes.", ""].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
