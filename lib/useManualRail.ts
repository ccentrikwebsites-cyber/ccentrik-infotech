"use client";
import { useEffect, type RefObject } from "react";

// Touch and trackpads keep native scrolling; mouse users can drag the same rail.
export function useManualRail(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("manual-scroll-rail");
    let pointer: number | null = null, startX = 0, startY = 0, startScroll = 0, dragged = false;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startScroll = el.scrollLeft;
      dragged = false;
    };
    const move = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      const dx = event.clientX - startX;
      if (!dragged) {
        if (Math.abs(dx) <= 6 || Math.abs(dx) <= Math.abs(event.clientY - startY)) return;
        dragged = true;
        el.setPointerCapture(event.pointerId);
        el.classList.add("is-dragging");
      }
      event.preventDefault();
      el.scrollLeft = startScroll - dx;
    };
    const end = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      pointer = null;
      el.classList.remove("is-dragging");
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    };
    const click = (event: MouseEvent) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    };
    const preventImageDrag = (event: DragEvent) => event.preventDefault();
    const key = (event: KeyboardEvent) => {
      if (event.target !== el || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      el.scrollBy({ left: el.clientWidth * .8 * (event.key === "ArrowLeft" ? -1 : 1), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", preventImageDrag);
    el.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", preventImageDrag);
      el.removeEventListener("keydown", key);
      el.classList.remove("is-dragging");
      el.classList.remove("manual-scroll-rail");
    };
  }, [ref]);
}
