import { resumeData } from "../data";
import { copy } from "../portfolio";
import { SectionHeading } from "./Shared";

export function Manuscripts() {
  return (
    <section
      className="section-wrap section-block manuscripts-section"
      id="manuscripts"
    >
      <SectionHeading {...copy.manuscripts.heading} />
      <div className="manuscript-grid">
        {resumeData.manuscripts.map((item) => (
          <article className="manuscript-card" key={item.title}>
            <span className="status">{item.status}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="authors">
              <strong>Authors</strong>
              <span>{item.authors.join(", ")}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
