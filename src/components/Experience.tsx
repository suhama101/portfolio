import { Check } from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";
import { SectionHeading } from "./Shared";

export function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading {...copy.experience.heading} />
      <div className="experience-list">
        {resumeData.experience.map((experience, i) => (
          <article
            className="experience-item"
            key={`${experience.company}-${experience.period}`}
          >
            <div className="experience-meta">
              <span>{experience.period}</span>
              <span>{experience.location}</span>
            </div>
            <div className="experience-body">
              <h3>{experience.role}</h3>
              <p className="company">{experience.company}</p>
              <details open={i === 0}>
                <summary>Responsibilities & contributions</summary>
                <ul>
                  {experience.achievements.map((achievement) => (
                    <li key={achievement}>
                      <Check size={16} />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
