import { resumeData } from "../data";
import { copy } from "../portfolio";
import { ExternalLink, SectionHeading } from "./Shared";
import { lazy } from "react";
import { Deferred } from "./Deferred";
import { Evaluation } from "./Evaluation";
const ConceptPipeline = lazy(() => import("./ConceptPipeline"));

const barmResults = [
  ["CRC-VAL-HE-7K", "75.70%", "81.25%", "+5.55 pp"],
  ["WSSS4LUAD", "65.71%", "69.60%", "+3.89 pp"],
  ["SICAPv2 (Original)", "57.82%", "56.53%", "−1.29 pp"],
];

const sicapResults = [
  ["CONCH Baseline", "57.82%", "59.23%"],
  ["BARM-3", "56.53%", "56.17%"],
  ["Global AutoCLIP (Matched2)", "59.14%", "61.79%"],
  ["Local Equal Fusion", "59.76%", "60.80%"],
  ["Local AutoCLIP (Matched2)", "62.83%", "63.76%"],
];

function ThesisEvaluation() {
  return (
    <div className="min-w-0 text-[15px]">
      <table className="w-full text-right text-[13px] tabular-nums max-[375px]:text-[12px] sm:text-[15px]">
        <caption className="status pb-3 text-left">
          BARM-3 Cross-Dataset Evaluation
        </caption>
        <thead className="text-(--blue)">
          <tr>
            <th scope="col" className="py-2 text-left">Dataset</th>
            <th scope="col" className="pl-1">CONCH Baseline</th>
            <th scope="col" className="pl-1 whitespace-nowrap">BARM-3</th>
            <th scope="col" className="pl-1">Difference</th>
          </tr>
        </thead>
        <tbody>
          {barmResults.map(([dataset, baseline, barm, difference]) => (
            <tr key={dataset} className="border-t border-(--line)">
              <th scope="row" className="py-2 text-left font-medium">{dataset}</th>
              <td className="pl-1">{baseline}</td>
              <td className="pl-1">{barm}</td>
              <td className="pl-1 whitespace-nowrap">{difference}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-[13px]">
        Scores show balanced accuracy. Differences are in percentage points (pp).
        I used CRC-VAL-HE-7K for development and WSSS4LUAD and SICAPv2 for subsequent evaluation.
      </p>
      <p className="mb-7">
        BARM-3 improved balanced accuracy over the official CONCH baseline on
        colorectal and lung histopathology datasets but underperformed on SICAPv2.
        These findings motivated further investigation of local visual evidence
        and adaptive score fusion to address dataset-specific limitations.
      </p>
      <table className="w-full text-right text-[13px] tabular-nums sm:text-[15px]">
        <caption className="status pb-3 text-left">
          SICAPv2 · Balanced accuracy
        </caption>
        <thead className="text-(--blue)">
          <tr>
            <th scope="col" className="py-2 text-left">Method</th>
            <th scope="col" className="pl-2">Original</th>
            <th scope="col" className="pl-2">Additional</th>
          </tr>
        </thead>
        <tbody>
          {sicapResults.map(([method, original, additional]) => (
            <tr key={method} className="border-t border-(--line) last:text-(--teal)">
              <th scope="row" className="py-2 text-left font-medium">{method}</th>
              <td className="pl-2">{original}</td>
              <td className="pl-2">{additional}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        On both SICAPv2 partitions, BARM-3 scored below the CONCH baseline.
        Local AutoCLIP scored higher than global AutoCLIP and equal fusion,
        suggesting that local visual evidence and adaptive weighting can help.
        Distinguishing fine-grained Gleason grades remains challenging.
      </p>
      <div className="standings">
        <span>Evaluation datasets</span>
        <b>23,855 image records across four partitions from three datasets</b>
      </div>
      <ul className="detail-list">
        <li>CRC-VAL-HE-7K · Colorectal tissue · 7,081 images</li>
        <li>SICAPv2 · Prostate tissue · 2,122 original images and 9,959 additional patient-disjoint images</li>
        <li>WSSS4LUAD · Lung tissue · 4,693 images</li>
      </ul>
      <details className="mt-5">
        <summary className="text-(--blue)">Research technologies and methods</summary>
        <p>
          Python, PyTorch, CONCH, Vision Transformers, Vision-Language Models,
          Zero-Shot Learning, Cosine Similarity, Morphology-Aware Representations,
          Score Fusion, Local-View Aggregation, Statistical Evaluation
        </p>
      </details>
    </div>
  );
}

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
              <article
                className={panel === "thesis"
                  ? "research-item grid gap-y-7 min-[901px]:grid-cols-2 min-[901px]:gap-x-[6%]"
                  : "research-item"}
                key={item.title}
              >
                <div className="research-copy">
                  <span className="status">{item.status}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>{item.publication}</small>
                  {panel === "thesis" && (
                    <h4 className="status mt-6">Research contributions</h4>
                  )}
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
                {panel === "thesis" && <ThesisEvaluation />}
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
