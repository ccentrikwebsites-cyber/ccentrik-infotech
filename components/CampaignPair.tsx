import Image from "next/image";
import Link from "next/link";
import "@/app/velo-banners.css";

type Card = { label: string; title: string; text: string; image: string; alt: string };
export default function CampaignPair({ name, logo, summary, slug, cards }: { name: string; logo: React.ReactNode; summary: string; slug: string; cards: Card[] }) {
  return <div className="velo-campaign product-campaign-pair">
    <div className="velo-campaign-heading"><h2 className="section-title">{logo}</h2><p>{summary}</p></div>
    <div className="velo-campaign-grid">{cards.map((card, index) => <article className={`velo-campaign-card product-campaign-card-${index}`} key={card.label}>
      <div className="velo-campaign-copy"><p className="velo-campaign-label">{card.label}</p><h3 style={{ whiteSpace: "pre-line" }}>{card.title}</h3><p>{card.text}</p><Link className={index ? "button-secondary" : "button-primary"} href={index ? "/contact-us" : `/products/${slug}`}>{index ? "Request a demo" : `Explore ${name}`}</Link></div>
      <Image className="velo-campaign-art" src={card.image} width={1536} height={1024} sizes="(max-width: 700px) 100vw, 50vw" alt={card.alt} />
    </article>)}</div>
  </div>;
}
