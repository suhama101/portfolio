import { useState } from "react";
import { Scan, TextQuote, Blend, ListOrdered, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const stages = [
  {
    name: "Image",
    Icon: Scan,
    detail:
      "An image encoder represents visual features of a medical image as a vector.",
  },
  {
    name: "Text",
    Icon: TextQuote,
    detail:
      "A text encoder represents each candidate class description as a vector in a shared space. This branch can run independently of the image branch.",
  },
  {
    name: "Similarity",
    Icon: Blend,
    detail:
      "Compare the image vector with each text vector. Higher similarity indicates a closer match in this representation space.",
  },
  {
    name: "Ranking",
    Icon: ListOrdered,
    detail:
      "Rank the candidate descriptions by similarity. The highest-ranked label is the model’s prediction, not a clinical diagnosis.",
  },
];
export default function ConceptPipeline() {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="lab concept" aria-labelledby="concept-title">
      <span className="eyebrow">Conceptual illustration</span>
      <h3 id="concept-title">Zero-shot image classification</h3>
      <p>
        A pretrained vision-language model can compare an image with candidate
        labels without training on labeled examples of the target classes.
      </p>
      <div
        className="pipeline"
        role="group"
        aria-label="Explore the representation pipeline"
      >
        {stages.map(({ name, Icon }, i) => (
          <button
            key={name}
            aria-pressed={step === i}
            onClick={() => setStep(i)}
          >
            <Icon size={28} />
            {name}
          </button>
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {["M0 24 C50 24 45 50 100 50", "M0 76 C50 76 45 50 100 50"].map(
            (d, i) => (
              <g key={d}>
                <path
                  d={d}
                  stroke="#39526a"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                {(step === i || step >= 2) && (
                  <motion.path
                    key={step}
                    d={d}
                    fill="none"
                    stroke="#50e4d0"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    initial={reduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55 }}
                  />
                )}
              </g>
            ),
          )}
        </svg>
        <ArrowRight aria-hidden="true" />
      </div>
      <div className="explanation">
        <div aria-live="polite">
          <strong>{stages[step].name}</strong>
          <p>{stages[step].detail}</p>
        </div>
        <button
          className="button"
          onClick={() => setStep((step + 1) % stages.length)}
        >
          {step === 3 ? "Restart" : "Next step"} <ArrowRight size={16} />
        </button>
      </div>
      <p className="fine">
        General educational example. No patient data, thesis implementation
        details or experimental results are shown.
      </p>
    </section>
  );
}
