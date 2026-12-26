import { SocialLinks } from "./SocialLinks";
import { Network } from "./Network";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  BookOpen,
  CodeXml,
  Atom,
  Hexagon,
  Sparkles,
  Workflow,
  ScanEye,
  BrainCircuit,
} from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";

export function Hero() {
  const [first, last] = resumeData.name.split(" ");

  return (
    <section className="hero" id="home">
      <div className="hero-stage section-wrap">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <MapPin size={14} /> {resumeData.location}
          </div>
          <h1>
            {first} <span>{last}</span>
          </h1>
          <p className="role">{resumeData.title}</p>
          <p className="hero-lede">{copy.hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {copy.hero.projects} <ArrowRight size={17} />
            </a>
            <a className="button button-outline" href="#research">
              <BookOpen size={16} /> {copy.hero.research}
            </a>
            <a className="button button-quiet" href="#contact">
              {copy.hero.contact} <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-contact">
            <SocialLinks variant="both" />
            <a
              href={`mailto:${resumeData.email}`}
              aria-label={`Email ${resumeData.email}`}
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
        <Network />
      </div>
    </section>
  );
}
export function Practice() {
  const icons = [
    CodeXml,
    Atom,
    Hexagon,
    Sparkles,
    Workflow,
    ScanEye,
    BrainCircuit,
  ];
  return (
    <>
      <div className="hero-stack section-wrap">
        {copy.hero.stack.map((item, i) => {
          const Icon = icons[i];
          return (
            <span key={item}>
              {Icon && <Icon />}
              {item}
            </span>
          );
        })}
      </div>
      <aside className="hero-aside section-wrap">
        <span className="aside-label">{copy.hero.practiceLabel}</span>
        <strong>{copy.hero.practiceTitle}</strong>
        <p>{copy.hero.practiceDescription}</p>
        <span className="availability">
          <span /> {copy.hero.availability}
        </span>
      </aside>
    </>
  );
}
