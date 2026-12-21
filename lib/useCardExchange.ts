"use client";
import { useEffect, type RefObject } from "react";

type ExchangeOptions = { cards: string; track?: string; loopGroup?: string };

// Neighbours share one eased phase, so falling and rising always happen together.
export function useCardExchange(ref: RefObject<HTMLElement | null>, { cards: selector, track: trackSelector, loopGroup }: ExchangeOptions) {
  useEffect(() => {
    const viewport = ref.current;
    if (!viewport) return;
    const track = trackSelector ? viewport.querySelector<HTMLElement>(trackSelector) : viewport;
    const group = loopGroup ? viewport.querySelector<HTMLElement>(loopGroup) : null;
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>(selector));
    const count = group ? group.querySelectorAll(selector).length : cards.length;
    if (!track || count < 2) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const readPosition = () => group
      ? viewport.scrollLeft / Math.max(1, group.offsetWidth) * count
      : Math.max(0, Math.min(1, viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth))) * (count - 1);
    let current = readPosition();
    let frame = 0;
    let previousTime = 0;
    viewport.dataset.cardExchange = "true";
    const clear = () => cards.forEach(card => card.style.removeProperty("transform"));
    const update = (time: number) => {
      frame = 0;
      if (preference.matches) { clear(); return; }
      const raw = readPosition();
      // Continue through a duplicated logo belt's wrap without reversing its motion.
      const target = group ? raw + Math.round((current - raw) / count) * count : raw;
      const elapsed = previousTime ? Math.max(0, time - previousTime) : 16;
      previousTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / 120));
      if (Math.abs(target - current) < .0001) current = target;
      const position = group ? ((current % count) + count) % count : current;
      const active = Math.floor(position);
      const phase = position - active;
      // Zero velocity and acceleration at both ends prevent a bump at hand-off.
      const exchange = phase ** 3 * (phase * (phase * 6 - 15) + 10);
      const next = group ? (active + 1) % count : active + 1;
      cards.forEach((card, index) => {
        const slot = group ? index % count : index;
        const lift = slot === active ? 1 - exchange : slot === next ? exchange : 0;
        card.style.transform = `translate3d(0,${-18 * lift}px,0)`;
      });
      if (current !== target) frame = requestAnimationFrame(update);
      else previousTime = 0;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const changePreference = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      current = readPosition();
      if (preference.matches) clear();
      else queue();
    };
    const observer = new ResizeObserver(queue);
    observer.observe(viewport);
    if (track !== viewport) observer.observe(track);
    viewport.addEventListener("scroll", queue, { passive: true });
    preference.addEventListener("change", changePreference);
    queue();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", queue);
      preference.removeEventListener("change", changePreference);
      cancelAnimationFrame(frame);
      clear();
      delete viewport.dataset.cardExchange;
    };
  }, [ref, selector, trackSelector, loopGroup]);
}
