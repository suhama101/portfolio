import { GraduationCap } from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";
import { SectionHeading } from "./Shared";

export function Education() {
  return (
    <section
      className="section-wrap section-block education-section"
      id="education"
    >
      <SectionHeading {...copy.education.heading} />
      <div className="education-list">
        {resumeData.education.map((item) => (
          <article key={item.degree}>
            <GraduationCap size={20} />
            <div>
              <h3>{item.degree}</h3>
              <p>
                {item.institution} · {item.location}
              </p>
              <span>
                {item.period} · {item.cvData}
              </span>
              {item.coursework && (
                <p className="coursework">
                  <strong>Coursework completed:</strong> {item.coursework}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="education-list foundation-list">
        {resumeData.academicFoundation.map((item) => (
          <article key={item.degree}>
            <GraduationCap size={20} />
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <span>{item.period}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
