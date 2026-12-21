"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { products, type Product } from "@/lib/products";
import { useManualRail } from "@/lib/useManualRail";
import { useCardExchange } from "@/lib/useCardExchange";
import ProductPreview from "./ProductPreview";
import VeloLogo from "./VeloLogo";
import SelloraLogo from "./SelloraLogo";
import ResolvedLogo from "./ResolvedLogo";

function ProductCard({ product: p }: { product: Product }) {
  return <article className={`showcase-card showcase-${p.slug}`} aria-label={p.name}>
    <div className="showcase-card-copy">
      <p className="showcase-category">{p.category}</p>
      <h3>{p.slug === "recruitment-hr" ? <VeloLogo /> : p.slug === "sales-crm" ? <SelloraLogo /> : p.slug === "itsm" ? <ResolvedLogo /> : p.name}</h3>
      <p className="showcase-promise">{p.tagline}</p>
      <p className="showcase-description">{p.intro}</p>
      <div className="product-story-actions"><Link className="button-primary" href={`/products/${p.slug}`}>Explore {p.short}<span aria-hidden="true">↗</span></Link><Link className="product-text-link" href="/contact-us">Book a demo</Link></div>
    </div>
    <ProductPreview product={p} />
    <ul className="showcase-capabilities">{p.features.slice(0, 3).map(f => <li key={f.title}>{f.title}</li>)}</ul>
  </article>;
}

export default function Products() {
  const list = useRef<HTMLDivElement>(null);
  useManualRail(list);
  useCardExchange(list, { cards: ".showcase-card" });
  const listId = useId();
  const [position, setPosition] = useState({ index: 0, prev: false, next: true });
  const updatePosition = () => {
    const el = list.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    setPosition({ index: Math.min(products.length - 1, Math.round(el.scrollLeft / step)), prev: el.scrollLeft > 2, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  };
  const move = (direction: number) => {
    const el = list.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollTo({ left: (Math.round(el.scrollLeft / step) + direction) * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  useEffect(() => {
    if (!list.current) return;
    const observer = new ResizeObserver(updatePosition);
    observer.observe(list.current);
    updatePosition();
    return () => observer.disconnect();
  }, []);

  return <section id="products" className="product-collection" aria-labelledby="products-heading">
    <div className="site-container showcase-heading"><p className="section-eyebrow">Our products</p><div><h2 id="products-heading" className="section-title">Good teams deserve<br />better tools.</h2><p>More time with customers. The right people hired.<br />One less issue waiting to be solved.</p></div></div>
    <div key="list" className="site-container product-manual product-manual-all">
      <div ref={list} id={listId} className="product-card-list" onScroll={updatePosition} tabIndex={0} aria-label="Our products. Swipe or use the arrow buttons to browse.">{products.map(p => <ProductCard key={p.slug} product={p} />)}</div>
      <div className="product-manual-controls">
        <p aria-live="polite" aria-atomic="true">{position.index + 1} of {products.length} products · Swipe to explore</p>
        <div className="flex gap-2">
          <button type="button" className="ins-nav" onClick={() => move(-1)} disabled={!position.prev} aria-controls={listId} aria-label="Previous product">←</button>
          <button type="button" className="ins-nav" onClick={() => move(1)} disabled={!position.next} aria-controls={listId} aria-label="Next product">→</button>
        </div>
      </div>
    </div>
  </section>;
}
