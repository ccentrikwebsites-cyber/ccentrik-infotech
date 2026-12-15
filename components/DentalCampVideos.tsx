import { Section } from "./PageShell";

export default function DentalCampVideos() {
  return (
    <Section title="Dental Check-Up Camp" sub="A look at our team's dental check-up camp and the people who made it happen.">
      <div className="dental-camp-videos">
        {[1, 2, 3].map((number) => (
          <video key={number} controls playsInline preload="metadata" poster={`/img/dental/dental-${number}.webp`} aria-label={`Dental check-up camp video ${number}`}>
            <source src={`/video/dental/dental-${number}.mp4`} type="video/mp4" />
            Your browser does not support video playback. <a href={`/video/dental/dental-${number}.mp4`}>Download the video</a>.
          </video>
        ))}
      </div>
    </Section>
  );
}
