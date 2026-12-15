import Link from "next/link";
import { PageShell } from "./PageShell";
import SelloraLogo from "./SelloraLogo";
import SelloraBanners from "./SelloraBanners";
import "@/app/sellora.css";

export default function SelloraProductPage() {
  return <PageShell className="sellora-page">
    <header className="sellora-intro site-container">
      <Link className="sellora-back" href="/products">← All products</Link>
      <div className="sellora-intro-row"><SelloraLogo tagline /><p>Sales CRM by Ccentrik</p></div>
      <h1>Good conversations.<br />{" "}Stronger customer relationships.</h1>
      <p>Meet Sellora. A CRM for sales teams to organise leads, stay close to customers and keep every deal moving.</p>
      <nav className="sellora-story-nav" aria-label="Explore Sellora"><a href="#pitch">Pitch</a><span aria-hidden="true">→</span><a href="#connect">Connect</a><span aria-hidden="true">→</span><a href="#convert">Convert</a></nav>
    </header>
    <div className="site-container sellora-story"><SelloraBanners /></div>
    <section className="sellora-team site-container" aria-labelledby="sellora-team-title">
      <div><h2 id="sellora-team-title">One shared view.<br />For everyone behind the sale.</h2><p>Sales reps know their next action. Managers see the pipeline. Account teams keep the relationship going after the deal is won.</p></div>
      <div className="sellora-team-cta"><SelloraLogo /><p>Pitch. Connect. Convert.</p><Link className="button-primary" href="/contact-us">Book a Sellora demo</Link></div>
    </section>
    <nav className="sellora-other site-container" aria-label="Other products"><p>Also from Ccentrik</p><Link href="/products/recruitment-hr">Velo · Recruitment & HR</Link><Link href="/products/itsm">Resolved · IT service management</Link></nav>
  </PageShell>;
}
