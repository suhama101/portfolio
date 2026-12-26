import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { copy } from "../portfolio";

const definitions: Record<string, string> = {
  Recall:
    "Of the actual positive cases, the proportion correctly identified as positive.",
  PPV: "Of the cases predicted positive, the proportion that were actually positive. Also called precision.",
  Specificity:
    "Of the actual negative cases, the proportion correctly identified as negative.",
  AUROC:
    "Area under the receiver operating characteristic curve. It summarizes how well scores separate positive and negative cases across thresholds.",
  AUPRC:
    "Area under the precision–recall curve. It summarizes the trade-off between precision and recall across thresholds and depends on class prevalence.",
};
export function Evaluation({
  metrics,
}: {
  metrics: { label: string; value: string }[];
}) {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const current = metrics[selected];
  return (
    <div className="evaluation">
      <span className="eyebrow">{copy.research.evaluation}</span>
      <div
        className="metric-options"
        role="group"
        aria-label="Select a metric for its definition"
      >
        {metrics.map(({ label, value }, i) => {
          const max = value.endsWith("%") ? 100 : 1;
          return (
            <button
              key={label}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <strong>{value}</strong>
              {label}
              <span className="track">
                <motion.i
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: parseFloat(value) / max }}
                  viewport={{ once: true }}
                  transition={{ duration: reduced ? 0 : 0.65 }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <b>{current.label}</b> · {definitions[current.label]}
      </div>
      <p className="fine">
        Bars show the full scale of each metric. Rates use 0–100%. Areas under
        curves use 0–1. Select a value to read its definition.
      </p>
    </div>
  );
}
