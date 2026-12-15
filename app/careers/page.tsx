import { pageMetadata } from "@/lib/seo";
import StructuredData from "@/components/StructuredData";
import Image from "next/image";
import ImageBanner from "@/components/ImageBanner";
import type { Metadata } from "next";
import { PageShell, PageHero, Section } from "@/components/PageShell";
import CareersOpportunities from "@/components/CareersOpportunities";
import CareersVideo from "@/components/CareersVideo";
import "./careers-page.css";
export const metadata: Metadata = pageMetadata("/careers");

const stories = [
  { label: "Team activities", title: "A little time together goes a long way.", text: "The conversations between projects matter too. Shared challenges, lighter moments and a chance to get to know the people beside you make room for stronger connections.", image: "team-activities", alt: "Illustrative scene of colleagues building a craft-stick bridge during a friendly team activity" },
  { label: "Learning together", title: "Learn it. Try it. Share it.", text: "A question can open up a new way of working. Explore ideas with colleagues, put them into practice on real business problems and pass on what you discover.", image: "learning-together", alt: "Illustrative scene of consultants sharing knowledge during a small hands-on laptop workshop" },
  { label: "Career growth", title: "Build confidence. Take your next step.", text: "Grow through the work you do and the people you learn from. Bring your perspective, deepen your SAP expertise and build the confidence to take on your next challenge.", image: "career-growth", alt: "Illustrative mentoring conversation between two technology consultants discussing an idea" },
];

export default function Page() {
  return <PageShell className="careers-page"><StructuredData path="/careers" />
    <PageHero className="careers-hero" eyebrow="Careers" title="Do meaningful work. Keep getting better." text="Bring your curiosity, your SAP expertise and your own way of thinking. Build your next chapter with a team that learns together." visual={<CareersVideo />} actions={<a className="button-primary" href="#opportunities">Explore opportunities</a>} />
    <div className="careers-life-banner"><ImageBanner image="/img/careers/life-at-ccentrik.webp" alt="Illustrative scene of colleagues sharing tea and conversation in a bright office pantry" title="Good work starts with good company." text="Life at Ccentrik is about the people behind the progress. The ideas we share, the questions we ask and the moments that bring us together." href="#life-at-ccentrik" label="Discover life at Ccentrik" /></div>
    <div id="life-at-ccentrik" className="product-page-anchor">
      <Section title="Room to connect. Space to grow." sub="A closer look at the people, learning and shared experiences behind a career in technology.">
        <div className="careers-stories">{stories.map(story => <article className="careers-story" key={story.image}>
          <div className="careers-story-photo"><Image src={`/img/careers/${story.image}.webp`} alt={story.alt} width={1536} height={1024} sizes="(max-width: 900px) 100vw, 55vw" /></div>
          <div className="careers-story-copy"><p className="section-eyebrow">{story.label}</p><h3>{story.title}</h3><p>{story.text}</p></div>
        </article>)}</div>
      </Section>
    </div>
    <div id="opportunities" className="product-page-anchor"><Section title="Find your next opportunity." sub="Explore our current openings and apply directly to our recruitment team." tint><CareersOpportunities /></Section></div>
  </PageShell>;
}
