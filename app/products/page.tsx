import { pageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import type { Metadata } from "next";
import { PageShell, Section, CTA } from "@/components/PageShell";
import ProductsHero from "@/components/ProductsHero";
import VeloBanners from "@/components/VeloBanners";
import SelloraBanners from "@/components/SelloraBanners";
import ResolvedBanners from "@/components/ResolvedBanners";
import "./products-page.css";

export const metadata: Metadata = pageMetadata("/products");
export default function Page() {
  return <PageShell className="products-page"><StructuredData path="/products" /><ProductsHero /><div id="product-range">
    <Section><SelloraBanners compact /></Section>
    <Section><VeloBanners /></Section>
    <Section><ResolvedBanners compact /></Section>
  </div><CTA title="Find the right fit for your team." /></PageShell>;
}
