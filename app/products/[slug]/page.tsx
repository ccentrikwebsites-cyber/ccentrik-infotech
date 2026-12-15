import { pageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
﻿import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VeloProductPage from "@/components/VeloProductPage";
import SelloraProductPage from "@/components/SelloraProductPage";
import ResolvedProductPage from "@/components/ResolvedProductPage";
import { products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`/products/${slug}`);
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find(product => product.slug === slug);
  if (!p) notFound();
  if (slug === "sales-crm") return <><StructuredData path={`/products/${slug}`} /><SelloraProductPage /></>;
  if (slug === "itsm") return <><StructuredData path={`/products/${slug}`} /><ResolvedProductPage /></>;
  return <><StructuredData path={`/products/${slug}`} /><VeloProductPage product={p} /></>;
}
