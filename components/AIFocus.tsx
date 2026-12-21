"use client";
import { useRef } from "react";
import { useManualRail } from "@/lib/useManualRail";
import { useCardExchange } from "@/lib/useCardExchange";
import { usePinnedPhotoRail } from "@/lib/usePinnedPhotoRail";
import Link from "next/link";
import PhotoRailControls from "./PhotoRailControls";
import "./ai-focus.css";

const items = [
  { name: "Custom AI Solutions", text: "AI and automation built around your SAP data, processes and the problems your teams face every day.", points: ["Process automation","SAP data use cases","Secure workflow design"], href: "/services/system-integrations" },
  { name: "Joule AI", text: "SAP's generative AI copilot, rolled out for your users so they can ask in plain language and get things done.", points: ["User setup and enablement","Joule Agents","SAP application adoption"], href: "/our-services" },
  { name: "Integrations", text: "Connect SAP with third-party, cloud and AI services using APIs and event-driven patterns.", points: ["SAP and third-party systems","API and event integration","Legacy connectivity"], href: "/services/system-integrations" },
  { name: "BTP CAP Apps", text: "Cloud-native apps on SAP BTP using the Cloud Application Programming Model, with AI built in.", points: ["Clean-core extensions","CAP services and APIs","Fiori user interfaces"], href: "/our-services" },
  { name: "AI Agents & Automation", text: "Agents that take care of repetitive SAP work such as approvals, reconciliations and follow-ups, with people in control.", points: ["Approval workflows","Reconciliation and follow-ups","Human sign-off"], href: "/our-services" },
  { name: "Data & Analytics", text: "Clean, connected SAP data and dashboards that your AI and your decision-makers can both rely on.", points: ["SAP Analytics Cloud","SAP Datasphere","Reporting and forecasting"], href: "/our-services" },
  { name: "AI Adoption & Support", text: "Training, governance and ongoing support so your teams actually use what we build and keep getting value from it.", points: ["Hands-on team training","AI governance","Application support"], href: "/services/ams" },
];

function SolutionBrand({ joule = false }: { joule?: boolean }) {
  return <svg className={joule ? "sap-service-brand sap-service-brand-joule" : "sap-service-brand"} viewBox={joule ? "50 58 140 124" : "0 62 256 132"} aria-hidden="true" focusable="false">
    <image href={joule ? "/brands/sap-joule.png" : "/brands/sap.webp"} width={joule ? 240 : 256} height={joule ? 240 : 256} />
  </svg>;
}

// Desktop pins the section while page scrolling advances the card row.
export default function AIFocus() {
  const section = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  useManualRail(view);
  usePinnedPhotoRail(section, view);
  useCardExchange(view, { cards: ".sap-card", track: ".rail-track" });

  return (
    <div ref={section} id="ai" className="sap-solutions content-rail pinned-photo-rail manual-photo-rail photo-rail relative">
      <section className="rail-stage isolate flex flex-col justify-center overflow-hidden" aria-labelledby="sap-solutions-title">
        <div className="site-container sap-heading">
          <h2 id="sap-solutions-title" className="hero-title text-3xl font-semibold text-[var(--color-heading)] sm:text-5xl">AI-Powered SAP Solutions</h2>
          <p>From a smarter SAP core to the way your teams work. Explore what we can build together.</p>
        </div>

        <div ref={view} tabIndex={0} aria-label="AI solutions. Swipe or use the arrow buttons to browse." className="rail-view w-full overflow-x-auto">
          <div className="rail-track flex w-max gap-5">
            {items.map((it, i) => (
              <div key={it.name} className="rail-item will-change-transform">
                <Link href={it.href} className="rail-card sap-card" aria-labelledby={`ai-title-${i}`} aria-describedby={`ai-description-${i}`}>
                  <SolutionBrand joule={i === 1} />
                  <div className="sap-card-copy">
                    <h3 id={`ai-title-${i}`}>{it.name}</h3>
                    <p id={`ai-description-${i}`}>{it.text}</p>
                    <ul className="sap-service-points">{it.points.map(point => <li key={point}>{point}</li>)}</ul>
                  </div>
                  <span className="sap-service-link">Explore solution <span aria-hidden="true">&rarr;</span></span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <PhotoRailControls label="AI solution" />
      </section>
    </div>
  );
}
