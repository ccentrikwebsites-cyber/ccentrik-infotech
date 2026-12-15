import { pageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import type { Metadata } from "next";
import { PageShell, PageHero, Section, CTA } from "@/components/PageShell";
import InsightsLibrary from "@/components/InsightsLibrary";

export const metadata: Metadata = pageMetadata("/insights");

export default function Page() {
  return (
    <PageShell><StructuredData path="/insights" />
      <PageHero eyebrow="Insights" title="Ideas that move business forward" text="Practical SAP perspectives, ideas for better business, and stories from our people." img="/img/unique/insights-hero.webp" imgAlt="Illustrative scene of an analyst exploring business data" />
      <Section>
        <InsightsLibrary />
      </Section>
      <CTA />
    </PageShell>
  );
}
