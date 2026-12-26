import { resumeData } from "../data";
import { copy } from "../portfolio";
import { ExternalLink, SectionHeading } from "./Shared";
import { lazy } from "react";
import { Deferred } from "./Deferred";
import { Evaluation } from "./Evaluation";
const ConceptPipeline = lazy(() => import("./ConceptPipeline"));

export function Research({ panel }: { panel: string }) {
  return (
    <section className="research-band" id="research">
      {panel === "research" && (
        <div className="section-wrap research-intro">
          <SectionHeading {...copy.research.heading} />
          <div className="research-interests">
            <span>{copy.research.interestsLabel}</span>
            <div>
              {copy.research.interests.map((interest) => (
                <b key={interest}>{interest}</b>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="section-wrap research-list">
        {panel !== "zero-shot" &&
          panel !== "evaluation" &&
          resumeData.research
            .filter((item) =>
              panel === "thesis" ? !item.metrics : !!item.metrics,
            )
            .map((item) => (
              <article className="research-item" key={item.title}>
                <div className="research-copy">
                  <span className="status">{item.status}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>{item.publication}</small>
                  {item.details && (
                    <ul className="detail-list">
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                  {item.standings && (
                    <div className="standings">
                      <span>{copy.research.standings}</span>
                      {item.standings.map((standing) => (
                        <b key={standing}>{standing}</b>
                      ))}
                    </div>
                  )}
                  {item.metrics && (
                    <a className="text-link" href="#evaluation">
                      Explore evaluation metrics
                    </a>
                  )}
                </div>
                {item.links && (
                  <div className="research-links">
                    {item.links.map((link) => (
                      <ExternalLink key={link.href} {...link} />
                    ))}
                  </div>
                )}
              </article>
            ))}
        {panel === "evaluation" &&
          resumeData.research.map(
            (item) =>
              item.metrics && (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <Evaluation metrics={item.metrics} />
                </div>
              ),
          )}
        {panel === "zero-shot" && (
          <Deferred id="zero-shot" label="zero-shot illustration">
            <ConceptPipeline />
          </Deferred>
        )}
      </div>
    </section>
  );
}
