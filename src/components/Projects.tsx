import { lazy, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Workflow,
  Landmark,
  BookOpen,
  PanelsTopLeft,
  Layers,
  HeartHandshake,
} from "lucide-react";
import { copy, projectFilters, primaryProjects } from "../portfolio";
import { ExternalLink, SectionHeading } from "./Shared";
import type { Project } from "../types";
import { Deferred } from "./Deferred";

const Demo = lazy(() => import("./SmartHireDemo"));
const covers: Record<string, [string, typeof Workflow, string]> = {
  smarthire: ["SmartHire AI", Workflow, "#5798ff"],
  noshirwan: ["Noshirwan & Sons", Layers, "#57d9cc"],
  issb: ["ISSB", Landmark, "#5db3ff"],
  pagb: ["PAGB", BookOpen, "#62ddbf"],
  fpsc: ["FPSC", PanelsTopLeft, "#ad90ff"],
  inotech: ["Inotech", Layers, "#61d5ef"],
  "care-circle": ["Care Circle", HeartHandshake, "#ce9fea"],
};

export function Projects({ demo }: { demo: boolean }) {
  const [filter, setFilter] =
    useState<(typeof projectFilters)[number][0]>("all");
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();
  const items = primaryProjects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  const project = items[index];
  const move = (step: number) =>
    setIndex((i) => (i + step + items.length) % items.length);
  return (
    <section
      className="section-wrap section-block projects-section"
      id="projects"
    >
      {!demo ? (
        <>
          <SectionHeading {...copy.projects.heading} />
          <div
            className="gallery"
            role="region"
            aria-label="Project explorer"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.altKey || e.metaKey || e.ctrlKey) return;
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              move(e.key === "ArrowRight" ? 1 : -1);
              if (
                e.target instanceof HTMLElement &&
                e.target.closest("article")
              )
                e.currentTarget.focus({ preventScroll: true });
            }}
          >
            <div className="gallery-bar">
              <div
                className="filter-row"
                role="group"
                aria-label="Filter projects"
              >
                {projectFilters.map(([value, label]) => (
                  <button
                    key={value}
                    className={
                      "filter-button" + (filter === value ? " active" : "")
                    }
                    aria-pressed={value === filter}
                    onClick={() => {
                      setFilter(value);
                      setIndex(0);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="arrows">
                <button aria-label="Previous project" onClick={() => move(-1)}>
                  <ArrowLeft />
                </button>
                <span aria-live="polite" aria-atomic="true">
                  {String(index + 1).padStart(2, "0")} / 0{items.length}
                  <span className="sr-only"> {project.title}</span>
                </span>
                <button aria-label="Next project" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div
              className="gallery-stage"
              onTouchStart={(e) => {
                const t = e.touches[0];
                start.current =
                  e.touches.length === 1
                    ? { x: t.clientX, y: t.clientY }
                    : null;
              }}
              onTouchCancel={() => {
                start.current = null;
              }}
              onTouchEnd={(e) => {
                if (!start.current) return;
                const t = e.changedTouches[0];
                const dx = t.clientX - start.current.x;
                const dy = t.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.6)
                  move(dx < 0 ? 1 : -1);
              }}
            >
              <motion.article
                className="showcase"
                key={project.id}
                data-project={project.id}
                initial={reduced ? false : { opacity: 0.35, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32 }}
              >
                <Cover project={project} />
                <div className="case-copy">
                  <span className="project-badge">
                    {project.clientDetails
                      ? "Professional client project"
                      : (project.type ??
                        (project.category === "professional"
                          ? "Professional work"
                          : "Independent work"))}
                  </span>
                  <h3>{project.title}</h3>
                  {project.clientDetails && (
                    <div className="project-meta">
                      {project.clientDetails.role} ·{" "}
                      {project.clientDetails.period}
                    </div>
                  )}
                  <div className="tech-list">
                    {project.tech.split(", ").map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.clientDetails && (
                      <ExternalLink
                        label="Live Website"
                        href={project.clientDetails.liveUrl}
                      />
                    )}
                    {project.links?.map((link) => (
                      <ExternalLink key={link.href} {...link} />
                    ))}
                  </div>
                  {project.id === "smarthire" && (
                    <a className="button button-primary" href="#smart-demo">
                      Explore simulation <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
                <details className="case-study">
                  <summary>Case study & contributions</summary>
                  <p>{project.description}</p>
                  {project.clientDetails && (
                    <p>{project.clientDetails.description}</p>
                  )}
                  <ul className="detail-list">
                    {(
                      project.clientDetails?.contributions ??
                      project.achievements
                    )?.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
              </motion.article>
            </div>
            <div
              className="project-picker"
              role="group"
              aria-label="Choose a project"
            >
              {items.map((item, i) => (
                <button
                  key={item.id}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                >
                  {covers[item.id][0]}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <Deferred id="smart-demo" label="SmartHire simulation">
          <Demo />
        </Deferred>
      )}
    </section>
  );
}

function Cover({ project }: { project: Project }) {
  const [label, Icon, color] = covers[project.id];
  if (project.clientDetails)
    return (
      <div className="cover">
        <img {...project.clientDetails.thumbnail} decoding="async" />
      </div>
    );
  return (
    <div className="cover" aria-hidden="true" style={{ color }}>
      <svg viewBox="0 0 500 340" fill="none" className="orbits">
        {Array.from({ length: 26 }, (_, i) => (
          <ellipse
            key={i}
            cx={
              project.id === "care-circle" ? 250 + Math.cos(i * 0.48) * 65 : 250
            }
            cy={project.id === "inotech" ? 104 + i * 5 : 170}
            rx={project.id === "issb" ? 200 - i * 4 : 192 - i * 2}
            ry={project.id === "pagb" ? 36 + i * 3 : 70 + i * 1.5}
            transform={
              "rotate(" +
              (project.id === "smarthire"
                ? i * 3 - 55
                : project.id === "fpsc"
                  ? i * 7
                  : project.id === "care-circle"
                    ? i * 1.8 - 23
                    : 0) +
              " 250 170)"
            }
            stroke="currentColor"
            opacity={0.16 + i * 0.015}
            strokeWidth=".85"
          />
        ))}
      </svg>
      <div className="symbol">
        <Icon size={42} strokeWidth={1.6} />
        <strong>{label}</strong>
      </div>
    </div>
  );
}
