import Image from "next/image";
import Link from "next/link";
import SelloraLogo from "./SelloraLogo";
import CampaignPair from "./CampaignPair";
import "@/app/sellora.css";

export const selloraBanners = [
  { id: "pitch", label: "Pitch", title: "Every lead.\nA better beginning.", text: "Bring leads, contacts and enquiry history into one place. Give every opportunity an owner, and start the next conversation with the full picture.", features: ["Leads & contacts", "Customer history", "Clear ownership"], image: "pitch", alt: "Sales professional organising customer profiles beside her laptop." },
  { id: "connect", label: "Connect", title: "The right follow-up.\nAt the right time.", text: "Keep calls, notes and upcoming tasks together. See who needs a response and what was discussed, so your team can pick up where the conversation left off.", features: ["Calls & activity", "Follow-up reminders", "Email & calendar connections"], image: "connect", alt: "Sales professional speaking to a customer, with a calendar and follow-up clock beside his laptop." },
  { id: "convert", label: "Convert", title: "From a promising lead\nto a closed deal.", text: "Follow opportunities through your sales pipeline. Keep quotes and proposals with the deal, review revenue forecasts, and carry customer history into the next opportunity.", features: ["Visual deal pipeline", "Quotes & proposals", "Reports & forecasting"], image: "convert", alt: "Sales professional reviewing a proposal with a customer, beside blue steps representing deal progress." },
];

export default function SelloraBanners({ compact = false }: { compact?: boolean }) {
  if (compact) return <CampaignPair name="Sellora" logo={<SelloraLogo tagline />} summary="From the first conversation to a lasting customer relationship." slug="sales-crm" cards={[selloraBanners[0], selloraBanners[2]].map((banner, index) => ({ ...banner, label: index ? "Deals & relationships" : "Leads & conversations", text: index ? "Follow deals, proposals and the next follow-up. Keep your sales pipeline moving with the full picture." : "Bring leads, contacts and customer history together. Start every conversation with the context you need.", image: `/img/unique/sellora-list-${index ? "deals" : "leads"}.webp` }))} />;
  const banners = selloraBanners;
  return <div className="sellora-banners">
    {banners.map((banner, index) => <section className={`sellora-banner sellora-banner-${banner.id}`} id={banner.id} key={banner.id} aria-labelledby={`sellora-${banner.id}`}>
      <div className="sellora-banner-copy">
        <p className="sellora-banner-stage">{banner.label}</p>
        <h2 id={`sellora-${banner.id}`}>{banner.title}</h2>
        <p>{banner.text}</p>
        <ul>{banner.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <Link className="button-primary" href="/contact-us">{index === 2 ? "See Sellora in action" : "Request a demo"}</Link>
      </div>
      <Image className="sellora-banner-art" src={`/img/products/sellora-${banner.image}-banner.webp`} width={1536} height={1024} sizes="(max-width: 760px) 100vw, 58vw" alt={banner.alt} />
    </section>)}
  </div>;
}
