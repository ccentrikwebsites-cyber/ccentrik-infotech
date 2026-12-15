import Image from "next/image";
import Link from "next/link";
import CampaignPair from "./CampaignPair";
import ResolvedLogo from "./ResolvedLogo";
import "@/app/sellora.css";

const banners = [
  { id: "request", label: "Requests & ownership", title: "Every request.\nIn the right hands.", text: "Bring requests from email, chat and your self-service portal into one queue. Set priorities, assign an owner and track response deadlines with SLA and escalation rules.", features: ["Incidents & requests", "Priority & assignment", "SLAs & escalations"], alt: "IT support professional organising service requests and response deadlines at her laptop." },
  { id: "resolve", label: "Resolution & knowledge", title: "Help your people\nget back to work.", text: "Keep updates, tasks and conversations with the ticket. Work together on a resolution, then save the answer in your knowledge base so people can find help themselves next time.", features: ["Team collaboration", "Ticket progress & updates", "Self-service & knowledge base"], alt: "Two IT colleagues resolving an issue together, with a blue checkmark and knowledge notebook." },
  { id: "improve", label: "Insights & improvement", title: "Fix the issue.\nLearn from the pattern.", text: "Review recurring problems, team workload and resolution trends. Follow changes through approvals and keep a record of the work, so your next improvement starts with the full picture.", features: ["Problem & change management", "Approvals & audit history", "Reports & service performance"], alt: "IT operations manager reviewing blue service charts and approved change folders." },
];

export default function ResolvedBanners({ compact = false }: { compact?: boolean }) {
  if (compact) return <CampaignPair name="Resolved" logo={<ResolvedLogo />} summary="From the first request to a better working day." slug="itsm" cards={banners.slice(0, 2).map((banner, index) => ({ ...banner, text: index ? "Bring your team, ticket updates and useful answers together. Resolve the issue and keep the answer for next time." : "One queue for IT requests. Give each issue an owner, a priority and a clear response deadline.", image: `/img/unique/resolved-list-${index ? "resolve" : "request"}.webp` }))} />;
  return <div className="sellora-banners resolved-banners">{banners.map((banner, index) => <section key={banner.id} id={banner.id} className={`sellora-banner${index === 1 ? " sellora-banner-connect" : ""}`} aria-labelledby={`resolved-${banner.id}`}>
    <div className="sellora-banner-copy"><p className="sellora-banner-stage">{banner.label}</p><h2 id={`resolved-${banner.id}`}>{banner.title}</h2><p>{banner.text}</p><ul>{banner.features.map(feature => <li key={feature}>{feature}</li>)}</ul><Link className="button-primary" href="/contact-us">{index === 2 ? "See Resolved in action" : "Request a demo"}</Link></div>
    <Image className="sellora-banner-art" src={`/img/products/resolved-${banner.id}-banner.webp`} width={1536} height={1024} sizes="(max-width: 760px) 100vw, 58vw" alt={banner.alt} />
  </section>)}</div>;
}
