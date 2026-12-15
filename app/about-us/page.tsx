import { pageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import ImageBanner from "@/components/ImageBanner";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PageHero, Section, CTA } from "@/components/PageShell";
import { Editorial, Principles } from "@/components/InnerContent";
import { values, companyJourney } from "@/lib/content";
export const metadata: Metadata = pageMetadata("/about-us");
export default function Page() {
 return <PageShell><StructuredData path="/about-us" /><PageHero eyebrow="Who we are" title="Good technology starts with understanding people." text="We bring business understanding and SAP expertise to the same table. So the systems you invest in work for the people who use them." img="/img/unique/about-hero.webp" imgAlt="Illustrative scene of consultants working together" actions={<Link href="/our-services" className="button-primary">Discover what we do</Link>} />
 <Section><Editorial image="/img/pages/architecture.webp" alt="Illustrative view of contemporary office architecture" title="Close to your business. Committed to the outcome."><p>Ccentrik helps organisations implement SAP, connect their applications and improve the way work gets done. We start with your processes, your people and the decisions that need to become easier.</p><p>From a first implementation to the everyday work of running an enterprise, our consultants work alongside your team. Clear ownership, practical advice and knowledge sharing are part of the delivery.</p><Link href="/our-team" className="product-text-link">Meet the people behind the work ↗</Link></Editorial></Section>
 <section className="site-section company-journey-section"><div className="site-container">
   <div className="site-section-heading"><h2 className="section-title">Ccentrik&apos;s Journey: From Ideas to Outcomes</h2><p>Eight years of steady growth, built on one promise: Outcome is the language.</p></div>
   <ol className="company-timeline">{companyJourney.flatMap(({ act, years }) => years.map(({ year, title, text }) => <li key={year}>
     <p className="company-journey-act">{act}</p><h3>{year}: {title}</h3><p>{text}</p>
   </li>))}</ol>
   <div className="company-journey-closing"><p><em>Every year, one goal: better outcomes for clients.</em></p><Link href="/contact-us" className="product-text-link">Partner with Ccentrik <span aria-hidden="true">→</span></Link></div>
 </div></section>
 <ImageBanner image="/img/unique/about-banner.webp" alt="Illustrative scene of a consulting team sharing ideas" title="People make the difference." text="Shared knowledge, thoughtful questions and a commitment to seeing the work through." href="/our-team" label="Get to know our team" />
 <Section title="The way we work matters." sub="Our values show up in everyday decisions, from the questions we ask to the commitments we keep."><Principles items={values} /></Section><CTA title="Let's talk about where you're headed." /></PageShell>;
}
