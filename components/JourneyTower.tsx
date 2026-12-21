"use client";
// Image overview → choose a chapter → 360° hall → choose a year → 360° room.
// Content and hotspot positions: lib/journeyTower.ts. 360 viewer: components/journey/pano.ts.
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Pano } from "@/components/journey/pano";
import {
  ACTS, YEARS, JOURNEY_IMAGE, TITLE, SUBTITLE, CLOSING, CTA, actOf, yearOf,
  type ActId, type Spot,
} from "@/lib/journeyTower";

type Scene = { kind: "tower" } | { kind: "hall"; act: ActId } | { kind: "year"; year: number };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const VEIL_MS = 380;
const range = (act: ActId) => {
  const ys = YEARS.filter((y) => y.act === act).map((y) => y.year);
  return `${ys[0]} to ${ys[ys.length - 1]}`;
};

export default function JourneyTower() {
  const [scene, setScene] = useState<Scene>({ kind: "tower" });
  const [veil, setVeil] = useState(false);
  const [finale, setFinale] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [storyMoment, setStoryMoment] = useState(-1);
  const [hoveringStory, setHoveringStory] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const sceneRef = useRef<Scene>(scene);
  sceneRef.current = scene;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const panoRef = useRef<Pano | null>(null);
  const busy = useRef(false);
  useEffect(() => {
    if (panoRef.current) panoRef.current.reading = hoveringStory || info !== null;
  }, [hoveringStory, info]);

  // 360 viewer: created once, renders only while a 360 scene is on screen
  useEffect(() => {
    let alive = true;
    import("@/components/journey/pano").then(({ Pano }) => {
      if (!alive || !canvasRef.current) return;
      panoRef.current = new Pano(canvasRef.current, (p) => {
        const layer = layerRef.current;
        if (!layer) return;
        const w = layer.clientWidth;
        layer.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
          const r = p.project({ s: +el.dataset.s!, t: +el.dataset.t! });
          const state = r.on ? "on" : el.dataset.edge ? "edge" : "off";
          if (el.dataset.state !== state) el.dataset.state = state;
          const side = r.side > 0 ? "r" : "l";
          if (el.dataset.side !== side) el.dataset.side = side;
          if (state === "on") el.style.transform = `translate3d(${r.x}px,${r.y}px,0) translate(-50%,-50%)`;
          else if (state === "edge")
            el.style.transform = r.side > 0
              ? `translate3d(${w - 16}px,${r.y}px,0) translate(-100%,-50%)`
              : `translate3d(16px,${r.y}px,0) translate(0,-50%)`;
        });
      });
    });
    return () => { alive = false; panoRef.current?.dispose(); panoRef.current = null; };
  }, []);

  const run = useCallback(async (fn: (p: Pano) => Promise<void>) => {
    const p = panoRef.current;
    if (busy.current || !p) return;
    busy.current = true;
    p.locked = true;
    setLoadError(false);
    try { await fn(p); } catch (e) { console.error(e); setVeil(false); setLoadError(true); } finally { busy.current = false; p.locked = false; }
  }, []);

  const enter = useCallback(async (p: Pano, url: string, view: Spot, next: Scene) => {
    await p.load(url);
    setScene(next);
    setInfo(null);
    setStoryMoment(-1);
    setHoveringStory(false);
    p.reading = false;
    p.autoRotate = next.kind === "hall" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    p.start();
    void p.show(url, view);
    setVeil(false);
  }, []);

  const goHall = useCallback((act: ActId) => run(async (p) => {
    const A = actOf(act);
    const loading = p.load(A.pano);
    setVeil(true);
    await sleep(VEIL_MS);
    await loading;
    await enter(p, A.pano, A.view, { kind: "hall", act });
    YEARS.filter((y) => y.act === act && y.pano).forEach((y) => void p.load(y.pano!).catch(() => {}));
  }), [run, enter]);

  const goYear = useCallback((year: number, door?: Spot) => run(async (p) => {
    const Y = yearOf(year);
    const url = Y.pano ?? actOf(Y.act).pano;
    const loading = p.load(url);
    if (door && sceneRef.current.kind === "hall") {
      const d = p.dive(door, 900);
      await sleep(560);
      setVeil(true);
      await d;
    } else {
      setVeil(true);
      await sleep(VEIL_MS);
    }
    await enter(p, url, Y.view, { kind: "year", year });
  }), [run, enter]);

  const goTower = useCallback(() => run(async (p) => {
    setVeil(true);
    await sleep(VEIL_MS);
    p.stop();
    setFinale(false);
    setScene({ kind: "tower" });
    setVeil(false);
  }), [run]);

  const sectionRef = useRef<HTMLElement>(null);

  const back = useCallback(() => {
    const s = sceneRef.current;
    if (finale) setFinale(false);
    else if (s.kind === "year") goHall(yearOf(s.year).act);
    else if (s.kind === "hall") goTower();
  }, [finale, goHall, goTower]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") back(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [back]);

  // Keep the experience embedded without intercepting normal page scrolling.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) panoRef.current?.stop();
      else if (sceneRef.current.kind !== "tower") panoRef.current?.start();
    });
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  const inPano = scene.kind !== "tower";
  const year = scene.kind === "year" ? yearOf(scene.year) : null;
  const actId: ActId | null = scene.kind === "hall" ? scene.act : year ? year.act : null;
  const act = actId ? actOf(actId) : null;
  const yi = year ? YEARS.indexOf(year) : -1;
  const soon = !!year && !year.pano;

  return (
    <section ref={sectionRef} id="journey" aria-label="Our journey" className={`jt relative h-svh min-h-[34rem] overflow-hidden bg-ink text-white select-none`}>
      {/* ── 360 canvas ── */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full touch-pan-y cursor-grab transition-[opacity,filter] duration-500 ${inPano ? "opacity-100" : "opacity-0 pointer-events-none"} ${soon ? "blur-[6px] brightness-[.5]" : ""}`}
      />

      <div className={`absolute inset-0 transition-opacity duration-300 ${inPano ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <img src={JOURNEY_IMAGE.src} alt={JOURNEY_IMAGE.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.9)_0%,rgba(255,255,255,.5)_28%,transparent_65%)]" />
      </div>

      {/* ── tower title ── */}
      {!inPano && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-5 pt-6 sm:px-10 sm:pt-16">
          <h2 className="hero-title max-w-md text-3xl font-semibold leading-tight text-heading sm:text-5xl">{TITLE}</h2>
          <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-copy sm:block sm:text-base">
            {SUBTITLE}
          </p>
        </div>
      )}
      {!inPano && (
        <div className="jt-mobile-floors absolute inset-x-5 bottom-24 z-20 sm:inset-x-10 min-[901px]:left-auto min-[901px]:w-72" aria-label="Choose a journey chapter">
          <div className="border-t border-black/15 bg-white/95 px-4">
            {ACTS.map((a) => <button key={a.id} onClick={() => goHall(a.id)} className="flex min-h-14 w-full items-center justify-between gap-6 border-b border-black/10 py-3 text-left text-ink last:border-b-0 hover:text-brand">
              <span className="text-base font-medium">{a.name}</span><span className="text-xs text-copy">{range(a.id)} <span aria-hidden="true">&#8594;</span></span>
            </button>)}
          </div>
        </div>
      )}

      {/* ── 360 hotspots ── */}
      <div ref={layerRef} className={`pointer-events-none absolute inset-0 z-10 ${inPano && !veil ? "" : "invisible"}`}>
        {scene.kind === "hall" && act!.doors.map((d) => {
          const Y = yearOf(d.year);
          return (
            <button
              key={`door-${d.year}`}
              data-spot data-edge="1" data-s={d.s} data-t={d.t} data-state="off"
              onClick={() => goYear(d.year, d)}
              className="group pointer-events-auto absolute left-0 top-0 hidden min-[901px]:block transition-opacity duration-200 data-[state=off]:pointer-events-none data-[state=off]:opacity-0"
            >
              <span className="block px-5 py-3 text-left transition duration-300 group-hover:text-brand rounded-md bg-white/95 text-ink  ring-1 ring-black/5">
                <span className="hero-title block text-2xl font-semibold leading-none text-brand">{d.year}</span>
                <span className="mt-1 block whitespace-nowrap text-sm font-medium">{Y.title}</span>
              </span>
            </button>
          );
        })}
        {year?.pano && year.info.map((h) => {
          const key = `${year.year}-${h.title}`;
          const open = info === key;
          return (
            <div
              key={key}
              data-spot data-s={h.s} data-t={h.t} data-state="off"
              className="group absolute left-0 top-0 data-[state=off]:invisible"
              onMouseEnter={() => setHoveringStory(true)}
              onMouseLeave={() => setHoveringStory(false)}
            >
              <button
                onClick={() => setInfo(open ? null : key)}
                onFocus={() => setHoveringStory(true)}
                onBlur={() => setHoveringStory(false)}
                aria-expanded={open}
                aria-label={h.title}
                className="pointer-events-auto grid h-8 w-8 place-items-center rounded-sm bg-white text-lg leading-none text-ink ring-1 ring-black/15 transition-colors hover:bg-brand hover:text-white"
              >
                {open ? "×" : "+"}
              </button>
              <div className={`absolute bottom-full left-1/2 mb-4 w-60 -translate-x-1/2 p-4 text-left rounded-md bg-white text-ink  ring-1 ring-black/5 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"}`}>
                <p className="hero-title text-base font-semibold leading-tight">{h.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-copy">{h.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {scene.kind === "hall" && !veil && <div className="jt-mobile-years absolute inset-x-4 bottom-24 z-20 grid gap-2 min-[901px]:hidden" aria-label="Choose a journey year">
        <p className="text-sm font-semibold text-white [text-shadow:0_1px_8px_black]">{act!.name} · Choose a year</p>
        {YEARS.filter((y) => y.act === actId).map((y) => <button key={y.year} onClick={() => goYear(y.year)} className="flex items-center gap-3 rounded-md bg-white/95 px-4 py-3 text-left text-ink ">
          <span className="font-semibold text-brand">{y.year}</span><span className="text-sm">{y.title}</span>
        </button>)}
      </div>}

      {/* ── top bar ── */}
      {inPano && (
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 bg-gradient-to-b from-ink/85 to-transparent px-5 pb-12 pt-5 sm:px-10">
          <nav className="flex min-w-0 items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm bg-white text-ink  ring-1 ring-black/10" aria-label="Breadcrumb">
            <button onClick={goTower} className="text-copy hover:text-brand">Journey</button>
            <span className="text-copy">/</span>
            {scene.kind === "year"
              ? <button onClick={() => goHall(act!.id)} className="truncate text-copy hover:text-brand">{act!.name}</button>
              : <span className="truncate">{act!.name}</span>}
            {year && <><span className="text-copy">/</span><span className="truncate">{year.year}</span></>}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={back} className="shrink-0 rounded-sm bg-brand px-5 py-2.5 text-xs font-semibold text-white   transition duration-300  hover:bg-brand-dark">Back</button>
          </div>
        </div>
      )}

      {inPano && !veil && !soon && (
        <p key={JSON.stringify(scene)} className="jt-hint pointer-events-none absolute left-1/2 top-[4.5rem] z-20 -translate-x-1/2 whitespace-nowrap text-sm text-white [text-shadow:0_1px_8px_rgba(0,0,0,.8)]">
          <span className="pointer-coarse:hidden">Move your mouse</span><span className="hidden pointer-coarse:inline">Drag</span>
          {scene.kind === "hall" ? " to look around, then choose a year" : " to look around"}
        </p>
      )}

      {/* ── year plaque ── */}
      {year && <div aria-hidden className="jt-mobile-story-shade pointer-events-none absolute inset-x-0 bottom-0 z-10 min-[901px]:hidden" />}
      {year && (
        <article key={year.year} className="jt-story jt-in absolute z-20 text-ink">
          <p className="jt-story-year font-semibold text-brand">{year.year}</p>
          <h3 className="jt-story-title hero-title font-bold">{storyMoment >= 0 ? year.info[storyMoment]?.title : year.title}</h3>
          <div aria-live="polite" className="jt-story-copy mt-3">
            <p className="text-[13px] leading-relaxed text-copy sm:text-[15px]">{storyMoment >= 0 ? year.info[storyMoment]?.text : year.text}</p>
          </div>
          {year.info.length > 0 && <div className="mt-3 flex items-center gap-1.5" role="group" aria-label="Story moments">
            <button onClick={() => setStoryMoment(-1)} aria-pressed={storyMoment === -1} className={`rounded-sm px-3 py-1.5 text-xs ${storyMoment === -1 ? "bg-transparent text-brand underline underline-offset-8" : "text-copy hover:bg-mist"}`}>Overview</button>
            {year.info.map((h, i) => <button key={h.title} aria-label={h.title} aria-pressed={storyMoment === i} onClick={() => setStoryMoment(i)} className={`grid h-8 w-8 place-items-center rounded-sm text-xs ${storyMoment === i ? "bg-brand text-white" : "bg-mist text-copy hover:text-brand"}`}>{i + 1}</button>)}
            {year.year === 2026 && <img src="/img/i'm joule.png" alt="Hi, I'm Joule" className="ml-auto h-8 w-auto rounded" />}
          </div>}
          {year.illustration && <p className="mt-3 text-[11px] text-copy">Illustrated moments from our journey</p>}
          {soon && <p className="mt-4 text-[13px] text-copy">The 360° room for this year is coming soon.</p>}
          <div className="mt-4 flex items-center justify-between gap-3">
            {yi > 0
              ? <button onClick={() => goYear(YEARS[yi - 1].year)} className="py-2.5 text-xs font-medium text-copy transition hover:text-brand">Back to {YEARS[yi - 1].year}</button>
              : <span />}
            {yi < YEARS.length - 1
              ? <button onClick={() => goYear(YEARS[yi + 1].year)} className="rounded-sm bg-brand px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark">On to {YEARS[yi + 1].year}</button>
              : <button onClick={() => setFinale(true)} className="rounded-sm bg-brand px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark">Finish the journey</button>}
          </div>
        </article>
      )}

      {/* Year navigation retains the original scene handlers. */}
      {(
        <nav aria-label="Journey timeline" className="jt-in absolute inset-x-0 bottom-0 z-20 flex justify-center px-3 pb-4">
          <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto border-t border-black/15 bg-white/95 px-2 py-1.5 text-ink">
            {ACTS.map((a) => (
              <div key={a.id} className="flex shrink-0 items-center gap-1 border-l border-black/10 pl-1 first:border-0 first:pl-0">
                <button onClick={() => goHall(a.id)} className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition hover:bg-brand-soft ${actId === a.id ? "bg-transparent text-brand underline underline-offset-8" : "text-brand"}`}>
                  {a.name}
                </button>
                {YEARS.filter((y) => y.act === a.id).map((y) => (
                  <button
                    key={y.year}
                    onClick={() => goYear(y.year)}
                    aria-current={year?.year === y.year ? "step" : undefined}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition ${year?.year === y.year ? "bg-brand text-white" : "text-ink hover:bg-brand-soft hover:text-brand"}`}
                  >
                    {y.year}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </nav>
      )}

      {/* ── transition veil ── */}
      {loadError && <div role="alert" className="absolute left-1/2 top-24 z-50 w-72 -translate-x-1/2 rounded-xl bg-white p-4 text-sm text-ink ">This scene could not load. Please choose the year again.<button className="mt-2 block text-brand underline" onClick={() => setLoadError(false)}>Dismiss</button></div>}
      <div className={`pointer-events-none absolute inset-0 z-40 bg-ink transition-opacity ${veil ? "opacity-100" : "opacity-0"}`} style={{ transitionDuration: `${VEIL_MS}ms` }} />

      {/* ── finale ── */}
      {finale && (
        <div className="jt-in absolute inset-0 z-50 flex items-center bg-ink/95 px-6 sm:px-24">
          <div className="max-w-3xl">
            <h3 className="hero-title text-3xl font-semibold leading-tight sm:text-5xl">{CLOSING}</h3>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              <Link href={CTA.href} className="rounded-sm bg-brand px-5 py-2.5 text-xs font-semibold text-white   transition duration-300  hover:bg-brand-dark">{CTA.label}</Link>
              <button onClick={goTower} className="text-white/75 underline underline-offset-4 hover:text-white">Replay the journey</button>
              <button onClick={() => setFinale(false)} className="text-white/75 underline underline-offset-4 hover:text-white">Keep exploring</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
