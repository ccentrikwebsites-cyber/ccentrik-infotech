import Link from "next/link";
import { PageShell } from "./PageShell";
import ResolvedLogo from "./ResolvedLogo";
import ResolvedBanners from "./ResolvedBanners";
import "@/app/sellora.css";

export default function ResolvedProductPage() {
  return <PageShell className="sellora-page resolved-page">
    <header className="sellora-intro site-container"><Link className="sellora-back" href="/products">← All products</Link>
      <div className="sellora-intro-row"><ResolvedLogo /><p>IT service management by Ccentrik</p></div>
      <h1>A clear path from<br />{" "}request to resolution.</h1><p>Meet Resolved. Give your IT team one place to manage requests, support your people and keep everyday work moving.</p>
      <nav className="sellora-story-nav" aria-label="Explore Resolved"><a href="#request">Request</a><span aria-hidden="true">→</span><a href="#resolve">Resolve</a><span aria-hidden="true">→</span><a href="#improve">Improve</a></nav>
    </header>
    <div className="site-container sellora-story"><ResolvedBanners /></div>
    <section className="sellora-team site-container" aria-labelledby="resolved-team-title"><div><h2 id="resolved-team-title">A better working day.<br />For both sides of the ticket.</h2><p>Employees know where to ask for help. Support teams know what needs attention. Service managers see workload, deadlines and the improvements that matter.</p></div><div className="sellora-team-cta"><ResolvedLogo /><p>IT support, with the next step in view.</p><Link className="button-primary" href="/contact-us">Book a Resolved demo</Link></div></section>
    <nav className="sellora-other site-container" aria-label="Other products"><p>Also from Ccentrik</p><Link href="/products/sales-crm">Sellora · Sales CRM</Link><Link href="/products/recruitment-hr">Velo · Recruitment & HR</Link></nav>
  </PageShell>;
}
