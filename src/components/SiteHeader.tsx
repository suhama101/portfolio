import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "../portfolio";
import { resumeData } from "../data";
import { SocialLinks } from "./SocialLinks";
import { motion, useReducedMotion } from "motion/react";

export function SiteHeader({ active }: { active: string }) {
  const reduced = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [more, setMore] = useState(false);

  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const extra = useRef<HTMLButtonElement>(null);
  const close = () => {
    setMenu(false);
    setMore(false);
  };
  useEffect(() => {
    if (!menu && !more) return;
    // A pointer click on WebKit does not always focus the menu trigger.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      (menu ? toggle : extra).current?.focus();
      close();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menu, more]);
  useEffect(() => {
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  const link = ([label, id]: readonly [string, string]) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={active === id ? "location" : undefined}
      onClick={close}
    >
      {label}
    </a>
  );
  const secondary = navigation.slice(5, -1);
  return (
    <>
      <div className="atmosphere" aria-hidden="true" data-section={active} />

      <header className="site-nav" ref={header}>
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <div className="section-wrap nav-inner">
          <a
            className="brand"
            href="#home"
            onClick={close}
            aria-label={resumeData.name}
          >
            <svg
              viewBox="0 0 65 36"
              width="57"
              height="34"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M32 5H14L5 17H25L16 30H1"
                stroke="#54d9f3"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M24 32L39 5L41 23L59 5L54 32"
                stroke="#6795ff"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={menu ? "nav-links is-open" : "nav-links"}
            aria-label="Primary navigation"
          >
            {navigation.slice(0, 5).map(link)}
            <div
              className="more"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setMore(false);
              }}
            >
              <button
                ref={extra}
                aria-expanded={more}
                aria-controls="extras"
                className={
                  secondary.some(([, id]) => id === active) ? "selected" : ""
                }
                onClick={() => setMore(!more)}
              >
                More <ChevronDown size={14} />
              </button>
              <div id="extras" className={more ? "extras open" : "extras"}>
                {secondary.map(link)}
              </div>
            </div>
            <div className="nav-socials">
              <SocialLinks variant="icons" />
            </div>
          </nav>
          <a
            className="nav-contact"
            href="#contact"
            aria-current={active === "contact" ? "location" : undefined}
            onClick={close}
          >
            Contact Me <ArrowUpRight size={16} />
          </a>
        </div>
        <motion.div
          className="reading-progress"
          initial={false}
          animate={{
            scaleX:
              (1 + navigation.findIndex(([, id]) => id === active)) /
              navigation.length,
          }}
          transition={{ duration: reduced ? 0 : 0.4 }}
          aria-hidden="true"
        />
      </header>
      <nav className="chapters" aria-label="Section shortcuts">
        {navigation.map(([label, id]) => (
          <a
            key={id}
            href={"#" + id}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
          >
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
