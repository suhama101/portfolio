import { ArrowUpRight } from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";

export function Writing() {
  return (
    <section
      className="section-wrap section-block writing-section"
      id="writing"
      aria-labelledby="writing-title"
    >
      <div className="section-heading">
        <h2 id="writing-title">{copy.writing.title}</h2>
        <p>{copy.writing.intro}</p>
      </div>
      <a
        className="button button-outline"
        href={resumeData.socials.medium}
        target="_blank"
        rel="noreferrer"
      >
        {copy.writing.action} <ArrowUpRight size={16} />
      </a>
    </section>
  );
}
