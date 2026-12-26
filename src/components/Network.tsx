import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { BrainCircuit, CodeXml, Cpu, Pause, Play } from "lucide-react";

// Synapses are aligned with the artwork's 1254 × 1254 coordinate system.
const fibers = [
  "M250 362 Q365 300 425 294 L489 489 Q564 364 667 257 L808 274 L977 317",
  "M175 641 Q321 664 489 489 L779 545 Q890 454 977 317",
  "M490 777 L525 668 L678 680 L779 545 L916 634 L1023 720",
  "M451 179 L425 294 L250 362 L143 439",
];
export function Network() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const animate = visible && !reduced && !paused;
  return (
    <div className="network" ref={ref}>
      {animate && (
        <motion.div
          className="aura"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.75, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <img
        src="/neural-network.webp"
        srcSet="/network-480.webp 480w, /network-800.webp 800w, /neural-network.webp 1254w"
        sizes="(max-width: 760px) min(96vw, 490px), min(49vw, 697px)"
        alt=""
        fetchPriority="high"
        width="1254"
        height="1254"
      />
      <svg aria-hidden="true" viewBox="0 0 1254 1254">
        {fibers.map((d, i) => (
          <g key={d}>
            <path
              d={d}
              fill="none"
              stroke="#92deff"
              strokeOpacity=".28"
              strokeWidth="1.4"
            />
            {animate && (
              <motion.path
                d={d}
                fill="none"
                stroke="white"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.045, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.95], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 3 + i * 0.6,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: "linear",
                }}
              />
            )}
          </g>
        ))}
      </svg>
      <div className="signal code">
        <CodeXml />
        Full Stack
      </div>
      <div className="signal ai">
        <Cpu />
        AI Engineering
      </div>
      <div className="signal medical">
        <BrainCircuit />
        Medical AI
      </div>
      {!reduced && (
        <button
          className="pause"
          aria-label={
            paused ? "Play network animation" : "Pause network animation"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}
