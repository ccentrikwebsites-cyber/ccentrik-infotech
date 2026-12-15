"use client";
import { useEffect, type RefObject } from "react";
import { SCROLL_CARDS_QUERY } from "@/lib/scrollCards";

// Pin each photo rail for exactly the horizontal distance its cards need.
export function usePinnedPhotoRail(section: RefObject<HTMLDivElement | null>, view: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = section.current;
    const viewport = view.current;
    const track = viewport?.querySelector<HTMLElement>(".rail-track");
    if (!root || !viewport || !track) return;
    const media = window.matchMedia(SCROLL_CARDS_QUERY);
    let distance = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (root.dataset.scrollPinned !== "true") return;
      const progress = Math.max(0, Math.min(distance, -root.getBoundingClientRect().top));
      viewport.scrollLeft = progress;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      distance = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const pinned = media.matches && distance > 0;
      root.dataset.scrollPinned = String(pinned);
      root.style.height = pinned ? `${window.innerHeight + distance}px` : "";
      if (!pinned) viewport.scrollLeft = 0;
      queue();
    };
    const key = (event: KeyboardEvent) => {
      if (root.dataset.scrollPinned !== "true" || event.target !== viewport || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const card = track.firstElementChild as HTMLElement | null;
      const step = (card?.offsetWidth || viewport.clientWidth) + parseFloat(getComputedStyle(track).gap || "0");
      const next = Math.max(0, Math.min(distance, viewport.scrollLeft + (event.key === "ArrowRight" ? step : -step)));
      window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + next, behavior: "smooth" });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", queue, { passive: true });
    viewport.addEventListener("keydown", key, true);
    measure();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", queue);
      viewport.removeEventListener("keydown", key, true);
      cancelAnimationFrame(frame);
      delete root.dataset.scrollPinned;
      root.style.height = "";
    };
  }, [section, view]);
}
