"use client";
import { useEffect, useRef } from "react";
import { useManualRail } from "@/lib/useManualRail";
import { useCardExchange } from "@/lib/useCardExchange";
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
  useCardExchange(rail, { cards: ".belt-face", track: ".belt-track", loopGroup: ".belt-track > ul" });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let position = el.scrollLeft;
    let hovered = false;
    let pressed = false;
    let resumeAfter = 0;
    const enter = (event: PointerEvent) => { if (event.pointerType === "mouse") hovered = true; };
    const leave = () => { hovered = false; };
    const down = () => { pressed = true; };
    const up = () => {
      if (!pressed) return;
      pressed = false;
      resumeAfter = performance.now() + 1500;
    };
    const interact = () => { resumeAfter = performance.now() + 1500; };
    const tick = (now: number) => {
      const elapsed = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      const group = el.querySelector<HTMLElement>(".belt-track > ul");
      if (group && !motion.matches && !document.hidden && !hovered && !pressed && !el.contains(document.activeElement) && now >= resumeAfter) {
        const width = group.offsetWidth;
        if (width > 0) {
          if (Math.abs(el.scrollLeft - position) > 1) position = el.scrollLeft;
          position = (position + elapsed * .04) % width;
          el.scrollLeft = position;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    el.addEventListener("wheel", interact, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("wheel", interact);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);
  return (
    <section id="clients" aria-labelledby="clients-heading" className="clients-section py-10 sm:py-12">
      <div className="site-container mb-7 text-center">
        <h2 id="clients-heading" className="hero-title text-xl font-bold sm:text-2xl">Our Clients</h2>
        <p className="mt-3 text-sm text-copy">Working together across industries.</p>
      </div>
      <div ref={rail} className="belt manual-client-rail" tabIndex={0} aria-label="Our clients. Automatically scrolling; hover or focus to pause. Swipe, drag or use arrow keys to browse.">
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
