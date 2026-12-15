import Link from "next/link";
import Img from "./Img";
export function Editorial({ image, alt, title, children }: { image: string; alt: string; title: string; children: React.ReactNode }) {
 return <div className="editorial-split"><div className="editorial-photo"><Img src={image} alt={alt} /></div><div className="editorial-copy"><h2 className="section-title">{title}</h2>{children}</div></div>;
}
export function Principles({ items }: { items: readonly (readonly string[])[] }) {
 return <div className="principle-grid">{items.map(([title,text])=><div key={title} className="principle-item"><h3>{title}</h3><p>{text}</p></div>)}</div>;
}
export function PillarCards({ items, showImages = true }: { showImages?: boolean; items: { slug: string; title: string; sub: string; img: string; text: string }[] }) {
 return <div className="pillar-grid">{items.map(p=><Link className="pillar-card" href={`/${p.slug}`} key={p.slug}>{showImages && <div className="pillar-photo"><Img src={`/img/unique/pillar-card-${p.slug}.webp`} alt={`Illustrative concept for our ${p.title.toLowerCase()} sustainability pillar`} /></div>}<div className="pillar-copy"><p className="section-eyebrow">{p.title}</p><h3>{p.sub}</h3><p>{p.text}</p><span className="product-text-link">Explore our approach ↗</span></div></Link>)}</div>;
}
