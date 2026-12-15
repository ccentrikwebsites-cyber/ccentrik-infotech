"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function BackToTop() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [inJourney, setInJourney] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onFocus = () => setEditing(window.matchMedia("(max-width: 900px)").matches && !!document.activeElement?.matches("input, textarea, select"));
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    const journey = document.getElementById("journey");
    setInJourney(false);
    const observer = new IntersectionObserver(([entry]) => setInJourney(entry.isIntersecting), { threshold: 0 });
    if (journey) observer.observe(journey);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("focusin", onFocus); document.removeEventListener("focusout", onFocus); observer.disconnect(); };
  }, [pathname]);

  return (
    // smooth scrolling comes from `html { scroll-behavior }` in globals.css, which respects reduced motion
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        window.dispatchEvent(new Event("back-to-top")); // releases sections that hold the scroll (JourneyTower)
        window.scrollTo({ top: 0 });
      }}
      className={`back-to-top fixed bottom-6 right-6 z-40 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-lg transition-all duration-300 hover:bg-brand-dark ${show && !inJourney && !editing ? "visible opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
