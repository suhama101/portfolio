import { SiteHeader } from "./components/SiteHeader";
import { Hero, Practice } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Research } from "./components/Research";
import { Manuscripts } from "./components/Manuscripts";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Competitions } from "./components/Competitions";
import { Writing } from "./components/Writing";
import { Contact } from "./components/Contact";
import { SiteFooter } from "./components/SiteFooter";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { navigation } from "./portfolio";

const panels: Record<string, string[][]> = {
  about: [
    ["about", "Profile"],
    ["practice", "Practice & highlights"],
  ],
  projects: [
    ["projects", "Project explorer"],
    ["smart-demo", "SmartHire demo"],
  ],
  competitions: [
    ["competitions", "November & December"],
    ["summer", "June & July"],
    ["winter", "February"],
  ],
  research: [
    ["research", "RARE26"],
    ["evaluation", "Evaluation"],
    ["thesis", "MS thesis"],
    ["zero-shot", "Zero-shot pipeline"],
  ],
};
function route(hash: string) {
  const id = hash.slice(1);
  const parent = navigation.find(
    ([, name]) => name === id || panels[name]?.some(([key]) => key === id),
  );
  return parent
    ? { active: parent[1], id, label: parent[0] }
    : { active: "home", id: "home", label: "Home" };
}

export default function UnifiedApp() {
  const [current, setCurrent] = useState(() => route(location.hash));
  const { active, id, label } = current;
  const index = navigation.findIndex(([, name]) => name === active);
  const view = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const direction = useRef(1);
  const wheel = useRef({ last: 0, total: 0, locked: false });
  useLayoutEffect(() => {
    const main = view.current!;
    main.scrollTop = 0;
    if (location.hash) main.focus({ preventScroll: true });
  }, [current]);
  useEffect(() => {
    const main = view.current!;
    const change = (hash: string, push = false) => {
      const next = route(hash);
      direction.current =
        navigation.findIndex(([, name]) => name === next.active) >= index
          ? 1
          : -1;
      if (push && location.hash !== hash) history.pushState(null, "", hash);
      setCurrent(next);
    };
    const sync = () => change(location.hash);
    const click = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button ||
        e.ctrlKey ||
        e.shiftKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      const hash = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      )?.hash;
      if (!hash) return;
      e.preventDefault();
      if (hash === "#main-content") {
        main.focus();
        return;
      }
      change(hash, true);
    };
    const step = (d: number) => {
      const next = navigation[index + d];
      if (next) change("#" + next[1], true);
    };
    const edge = (d: number) =>
      d < 0
        ? main.scrollTop <= 1
        : main.scrollTop + main.clientHeight >= main.scrollHeight - 2;
    const key = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        !e.key.startsWith("Arrow") ||
        (e.target as Element).closest(
          "input,textarea,select,[contenteditable],.is-open,.extras.open",
        ) ||
        document.querySelector(".nav-links.is-open,.extras.open")
      )
        return;
      const d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : -1;
      if (["ArrowUp", "ArrowDown"].includes(e.key) && !edge(d)) {
        e.preventDefault();
        main.scrollBy({ top: d * 72, behavior: "instant" });
        return;
      }
      e.preventDefault();
      if (!e.repeat) step(d);
    };
    // One section per wheel burst. Let long panels consume their own scroll first.
    const onWheel = (e: WheelEvent) => {
      if (
        e.ctrlKey ||
        Math.abs(e.deltaX) >= Math.abs(e.deltaY) ||
        document.querySelector(".nav-links.is-open,.extras.open")
      )
        return;
      const w = wheel.current,
        now = performance.now();
      if (now - w.last > 190) {
        w.total = 0;
        w.locked = false;
      }
      w.last = now;
      if (w.locked) {
        e.preventDefault();
        return;
      }
      if (!edge(e.deltaY)) {
        w.total = 0;
        return;
      }
      e.preventDefault();
      w.total += e.deltaY * (e.deltaMode ? 32 : 1);
      if (Math.abs(w.total) >= 48) {
        w.locked = true;
        step(Math.sign(w.total));
      }
    };
    let start: { x: number; y: number; up: boolean; down: boolean } | undefined;
    const touch = (e: TouchEvent) => {
      const t = e.touches[0];
      start =
        e.touches.length === 1 &&
        !(e.target as Element).closest(".gallery-stage,input,textarea")
          ? { x: t.clientX, y: t.clientY, up: edge(-1), down: edge(1) }
          : undefined;
    };
    const end = (e: TouchEvent) => {
      if (!start || e.touches.length) return;
      const dx = start.x - e.changedTouches[0].clientX,
        dy = start.y - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6)
        step(Math.sign(dx));
      else if (
        Math.abs(dy) > 85 &&
        Math.abs(dy) > Math.abs(dx) * 1.6 &&
        (dy > 0 ? start.down : start.up)
      )
        step(Math.sign(dy));
      start = undefined;
    };
    document.addEventListener("click", click);
    window.addEventListener("hashchange", sync);
    window.addEventListener("keydown", key);
    main.addEventListener("wheel", onWheel, { passive: false });
    main.addEventListener("touchstart", touch, { passive: true });
    main.addEventListener("touchend", end);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("keydown", key);
      main.removeEventListener("wheel", onWheel);
      main.removeEventListener("touchstart", touch);
      main.removeEventListener("touchend", end);
    };
  }, [index]);
  const pages = {
    home: <Hero />,
    about:
      id === "practice" ? (
        <>
          <Practice />
          <Highlights />
        </>
      ) : (
        <About />
      ),
    experience: <Experience />,
    projects: <Projects demo={id === "smart-demo"} />,
    research: <Research panel={id} />,
    manuscripts: <Manuscripts />,
    skills: <Skills />,
    education: <Education />,
    competitions: <Competitions panel={id} />,
    writing: <Writing />,
    contact: (
      <>
        <Contact />
        <SiteFooter />
      </>
    ),
  };
  const options = panels[active];
  return (
    <div className="site-shell">
      <SiteHeader active={active} />
      <main
        ref={view}
        tabIndex={-1}
        id="main-content"
        aria-label={label}
        data-page={active}
      >
        <div className="frame">
          <motion.div
            className="slide"
            key={id}
            initial={
              reduced ? false : { opacity: 0, y: direction.current * 24 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {options && (
              <nav
                className="subpages section-wrap"
                aria-label={label + " views"}
              >
                {options.map(([key, text]) => (
                  <a
                    key={key}
                    href={"#" + key}
                    aria-current={key === id ? "page" : undefined}
                  >
                    {text}
                  </a>
                ))}
              </nav>
            )}
            {pages[active]}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
