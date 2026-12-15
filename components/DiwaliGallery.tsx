import { Section } from "./PageShell";

const photos = [
  { src: "/img/diwali/diwali-1.webp", alt: "Ccentrik colleagues celebrating Diwali with children at Dream Girl Foundation", width: 1600, height: 1200 },
  { src: "/img/diwali/diwali-2.webp", alt: "A group moment with children and Ccentrik volunteers at the Diwali celebration", width: 1200, height: 1600 },
  { src: "/img/diwali/diwali-3.webp", alt: "Ccentrik volunteers and children sharing a moment at Dream Girl Foundation", width: 1600, height: 1200 },
];

export default function DiwaliGallery() {
  return <Section title="Lighting Up Dreams" sub="Celebrating Diwali with Dream Girl Foundation.">
    <div className="diwali-photo-gallery">{photos.map(({ src, alt, width, height }) => <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={`View full photo: ${alt}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
    </a>)}</div>
  </Section>;
}
