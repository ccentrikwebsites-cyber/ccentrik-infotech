import { Section } from "./PageShell";

const photos = [
  { src: "/img/planet/vriksharopan-1.webp", alt: "Ccentrik colleagues with saplings at the Vriksharopan tree-plantation drive" },
  { src: "/img/planet/vriksharopan-2.webp", alt: "Ccentrik team members holding saplings at the plantation site" },
  { src: "/img/planet/vriksharopan-3.webp", alt: "Ccentrik colleagues and event participants gathered at the Vriksharopan drive" },
];

export default function PlanetGallery() {
  return <Section title="Vriksharopan: Growing a Greener Tomorrow" sub="Our team joins the tree-plantation drive, putting care for the environment into practice.">
    <div className="planet-photo-gallery">{photos.map(({ src, alt }) => <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={`View full photo: ${alt}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" width={src.includes("-3.") ? 1600 : 1200} height={1200} />
    </a>)}</div>
  </Section>;
}
