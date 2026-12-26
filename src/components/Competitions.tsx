import { ArrowUpRight } from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";

export function Competitions({ panel }: { panel: string }) {
  return (
    <section
      className="section-wrap activities section-block"
      id="competitions"
      aria-labelledby="competitions-title"
    >
      <div className="section-heading">
        <span className="eyebrow">{copy.competitions.label}</span>
        <h2 id="competitions-title">{copy.competitions.title}</h2>
      </div>
      <div className="activities-grid">
        {resumeData.achievements
          .filter(
            (item) =>
              (item.period.startsWith("February")
                ? "winter"
                : item.period.startsWith("Ju")
                  ? "summer"
                  : "competitions") === panel,
          )
          .map((competition) => (
            <article key={competition.title}>
              <div>
                <span>{competition.period}</span>
                <h3>{competition.title}</h3>
                {competition.distinction && (
                  <p>
                    <strong>{competition.distinction}</strong>
                  </p>
                )}
                {competition.venue && <p>{competition.venue}</p>}
                {competition.description && <p>{competition.description}</p>}
              </div>
              {competition.links && (
                <div className="activity-links">
                  {competition.links.map(({ href, label }) =>
                    href ===
                    "/certificates/build-the-future-with-ai-2026.png" ? (
                      <div className="activity-links" key={href}>
                        <a
                          className="button button-outline"
                          href="/certificates/build-the-future-with-ai-2026.webp"
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View Certificate for ${competition.title} (opens in a new tab)`}
                        >
                          {label} <ArrowUpRight size={15} />
                        </a>
                        <a
                          className="text-link"
                          href={href}
                          download
                          aria-label={`Original PNG for ${competition.title} (download)`}
                        >
                          Original PNG
                        </a>
                      </div>
                    ) : (
                      <a
                        key={href}
                        className="button button-outline"
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${label} for ${competition.title} (opens in a new tab)`}
                      >
                        {label} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ),
                  )}
                </div>
              )}
            </article>
          ))}
      </div>
    </section>
  );
}
