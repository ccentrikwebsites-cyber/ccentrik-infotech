const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return clamp(t * t * t * (t * (t * 6 - 15) + 10));
};

// Keep two neighbours lifted. The outgoing left card and incoming third card
// exchange height using the same progress, while the middle card stays lifted.
export function photoRailFrame(progress: number, count: number, distance: number) {
  const steps = Math.max(0, count - 2);
  const time = clamp(progress) * steps;
  const active = Math.min(steps, Math.floor(time));
  const phase = time - active;
  const exchange = smooth((phase - .12) / .76);
  const travel = steps ? (active + exchange) / steps : 0;
  const lifts = Array.from({ length: count }, (_, index) => {
    if (index === active) return 1 - exchange;
    if (index === active + 1) return 1;
    if (index === active + 2) return exchange;
    return 0;
  });
  return { active, exchange, lifts, x: -Math.max(0, distance) * travel };
}

export function applyPhotoRailFrame(track: HTMLElement, progress: number, distance: number) {
  const frame = photoRailFrame(progress, track.children.length, distance);
  track.style.transform = `translate3d(${frame.x}px,0,0)`;
  Array.from(track.children).forEach((child, index) => {
    const card = child as HTMLElement;
    const pop = frame.lifts[index];
    card.style.transform = `translate3d(0,${-18 * pop}px,0)`;
    card.style.opacity = "1";
    card.style.zIndex = pop > 0 ? "2" : "1";
  });
}
