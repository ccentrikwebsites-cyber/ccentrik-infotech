"use client";
import { useRef } from "react";
import { useManualRail } from "@/lib/useManualRail";
// Logos live in public/clients. To add a client, drop the file there and add a line here.
// `dark` is for logos with white lettering.
const clients: { name: string; file: string; dark?: boolean }[] = [
  { name: "DEWA", file: "dewa.webp" },
  { name: "Fresenius Kabi", file: "fresenius-kabi.png" },
  { name: "Willowood", file: "willowood.png" },
  { name: "Artsana", file: "artsana.png" },
  { name: "AlSuhaimi", file: "alsuhaimi.png" },
  { name: "Studds", file: "studds.png" },
  { name: "Roto Pumps", file: "roto-pumps.png" },
  { name: "Khanna Paper", file: "khanna-paper.webp" },
  { name: "Archidply", file: "archidply.svg" },
  { name: "Numero Uno", file: "numero-uno.jpg" },
  { name: "Ceenex", file: "ceenex.png" },
  { name: "DigitalX", file: "digitalx.png", dark: true },
];

export default function Clients() {
  const rail = useRef<HTMLDivElement>(null);
  useManualRail(rail);
  return (
    <section id="clients" aria-labelledby="clients-heading" className="clients-section py-10 sm:py-12">
      <div className="site-container mb-7 text-center">
        <h2 id="clients-heading" className="hero-title text-xl font-bold sm:text-2xl">Our Clients</h2>
        <p className="mt-3 text-sm text-copy">Working together across industries.</p>
      </div>
      <div ref={rail} className="belt manual-client-rail" tabIndex={0} aria-label="Our clients. Swipe, drag or use arrow keys to browse.">
        <div className="belt-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {clients.map((c) => (
                <li key={c.file} className="belt-card shrink-0 pr-6">
                  <div className={`belt-face flex h-24 w-44 items-center justify-center rounded-xl p-5 ${c.dark ? "bg-ink" : "bg-mist/50"}`}>
                    <img src={`/clients/${c.file}`} alt={c.name} className="h-full w-full object-contain" />
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
