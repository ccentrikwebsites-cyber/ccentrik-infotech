"use client";
import { useRef } from "react";
import { useManualRail } from "@/lib/useManualRail";
import { useCardExchange } from "@/lib/useCardExchange";
import { usePinnedPhotoRail } from "@/lib/usePinnedPhotoRail";
import Link from "next/link";
import Img from "./Img";
import PhotoRailControls from "./PhotoRailControls";
import { industryCardImages, uniqueImage } from "@/lib/editorial-images";
import { industries } from "@/lib/content";

// Match the AI section's pinned desktop scroll and mobile swipe behavior.
export default function IndustriesStrip() {
  const section = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  useManualRail(view);
  usePinnedPhotoRail(section, view);
  useCardExchange(view, { cards: ".photo-card", track: ".rail-track" });
  return (
    <div ref={section} className="content-rail pinned-photo-rail manual-photo-rail photo-rail relative">
      <section className="rail-stage flex flex-col justify-center overflow-hidden pt-16 sm:pt-20">
        <div className="site-container">
          <h2 className="hero-title text-3xl font-semibold sm:text-5xl">Expertise Across Industries</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-copy sm:text-base [@media(max-height:700px)]:hidden">Deep SAP domain knowledge across retail, energy, chemicals, real estate and manufacturing, with outcomes tailored to each industry.</p>
        </div>

        <div ref={view} tabIndex={0} aria-label="Industries. Swipe or use the arrow buttons to browse." className="rail-view mt-2 w-full overflow-x-auto">
          <div className="rail-track flex w-max gap-5 py-6  will-change-transform">
            {industries.map((ind, i) => (
              <Link key={ind.name} href={`/industries-we-serve#industry-${i}`} className="rail-card photo-card group" aria-describedby={`industry-description-${i}`}>
                <Img src={uniqueImage(industryCardImages[i])} alt={`Illustrative view of ${ind.name.toLowerCase()}`} className="photo-card-image" />
                <div className="photo-card-shade" aria-hidden="true" />
                <p className="sr-only" id={`industry-description-${i}`}>{ind.impact[0]}.</p>
                <div className="photo-card-caption"><h3>{ind.name}</h3><span aria-hidden="true">&rsaquo;</span></div>
              </Link>
            ))}
          </div>
        </div>

        <PhotoRailControls label="industry" />
      </section>
    </div>
  );
}
