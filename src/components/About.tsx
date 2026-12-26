import { resumeData } from "../data";
import { copy } from "../portfolio";
import { SectionHeading } from "./Shared";

export function About() {
  return (
    <section className="section-wrap section-block about-section" id="about">
      <SectionHeading {...copy.about.heading} copy={resumeData.summary} />
      <div className="about-grid">
        {copy.about.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}
