import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  LoaderCircle,
  Play,
  RotateCcw,
  RefreshCw,
  FileText,
} from "lucide-react";

const resume =
  "Mira Lee | Built a React dashboard in TypeScript. Connected REST APIs and wrote SQL queries.";
const job = ["React", "TypeScript", "REST APIs", "SQL", "Docker", "Testing"];
const [candidate, experience] = resume.split(" | ");
const evidence = job.filter((skill) => experience.includes(skill));
const gaps = job.filter((skill) => !evidence.includes(skill));
const score = Math.round((100 * evidence.length) / job.length);
const plan: Record<string, string> = {
  Docker: "Containerize the dashboard and document how to run it locally.",
  Testing: "Write tests for successful and failed API responses.",
};
const steps = [
  ["Resume parsing", candidate + " · " + experience],
  ["Structured evidence extraction", evidence.join(" · ")],
  [
    "Job description matching",
    evidence.length +
      " of " +
      job.length +
      " requirements found in the sample resume.",
  ],
  [
    "Deterministic job-fit scoring",
    score + "% · Equal weight per requirement, rounded to the nearest percent.",
  ],
  [
    "Skill-gap identification",
    "No resume evidence for " + gaps.join(" or ") + ".",
  ],
  [
    "Personalized learning roadmap",
    gaps.map((gap, i) => i + 1 + ". " + plan[gap]).join(" "),
  ],
];

export default function SmartHireDemo() {
  const [stage, setStage] = useState(-1);
  const reduced = useReducedMotion();
  const done = stage === steps.length;
  const running = stage >= 0 && !done;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStage(stage + 1), reduced ? 350 : 1350);
    return () => clearTimeout(timer);
  }, [stage, running, reduced]);
  return (
    <section className="lab demo" aria-labelledby="demo-title">
      <div className="lab-heading">
        <div>
          <span className="eyebrow">Simulation · Fictional sample data</span>
          <h3 id="demo-title">
            SmartHire AI <span>/</span> MCP agent
          </h3>
        </div>
        <div className="demo-actions">
          <button
            className="button button-primary"
            aria-disabled={running}
            onClick={() => {
              if (!running) setStage(0);
            }}
          >
            {done ? <RefreshCw size={16} /> : <Play size={16} />}
            {done ? "Replay" : running ? "Running…" : "Run Demo"}
          </button>
          <button
            className="button"
            aria-disabled={stage === -1}
            onClick={() => setStage(-1)}
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>
      <div className="demo-layout">
        <ol>
          {steps.map(([name], i) => (
            <li
              key={name}
              data-state={
                stage > i ? "complete" : stage === i ? "current" : "waiting"
              }
              aria-current={stage === i ? "step" : undefined}
            >
              <span>
                {stage > i ? (
                  <Check size={16} />
                ) : stage === i ? (
                  <LoaderCircle className="spinner" size={16} />
                ) : (
                  i + 1
                )}
              </span>
              {name}
            </li>
          ))}
        </ol>
        <div className="readout">
          <div className="output-title">
            <FileText size={17} />
            {done ? "Sample results" : running ? "Processing" : "Sample inputs"}
            <span role="status">
              {done
                ? "Complete"
                : running
                  ? stage + 1 + " / 6 · " + steps[stage][0]
                  : "Ready"}
            </span>
          </div>
          {stage === -1 && (
            <>
              <h4>Resume</h4>
              <p>{resume}</p>
              <h4>Job description · Web developer</h4>
              <p>{job.join(" · ")}</p>
            </>
          )}
          {running && (
            <motion.div
              key={stage}
              initial={reduced ? false : { opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h4>{steps[stage][0]}</h4>
              <p>{steps[stage][1]}</p>
              <div className="track">
                <motion.i
                  initial={false}
                  animate={{ width: ((stage + 1) / 6) * 100 + "%" }}
                  transition={{ duration: reduced ? 0 : 0.55 }}
                />
              </div>
            </motion.div>
          )}
          {done && (
            <>
              <div className="fit">
                <strong>{score}%</strong>
                <span>
                  Illustrative fit
                  <br />
                  {evidence.length} of {job.length} requirements
                </span>
              </div>
              <p>
                <b>Matched</b> · {evidence.join(", ")}
              </p>
              <p>
                <b>Missing evidence</b> · {gaps.join(", ")}
              </p>
              <h4>Roadmap for {candidate}</h4>
              {gaps.map((gap, i) => (
                <p key={gap}>
                  {i + 1}. {plan[gap]}
                </p>
              ))}
              <details className="transcript">
                <summary>Review all six stages</summary>
                {steps.map(([name, output]) => (
                  <p key={name}>
                    <b>{name}</b> · {output}
                  </p>
                ))}
              </details>
            </>
          )}
        </div>
      </div>
      <p className="fine">
        Local simulation only. This example counts equally weighted skill
        matches and rounds to a whole percent. It does not call the live agent
        or evaluate real candidates.
      </p>
    </section>
  );
}
