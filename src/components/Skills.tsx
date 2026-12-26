import { useState } from "react";
import { copy, skillGroups } from "../portfolio";
import { SectionHeading } from "./Shared";

export function Skills() {
  const [skillSearch, setSkillSearch] = useState("");
  const groups = skillGroups.map(([name, skills]) => ({
    name,
    items: skills.filter((skill) =>
      skill.toLowerCase().includes(skillSearch.toLowerCase()),
    ),
  }));
  const matches = groups.reduce((sum, group) => sum + group.items.length, 0);
  return (
    <section className="section-wrap section-block skills-section" id="skills">
      <SectionHeading {...copy.skills.heading} />
      <div className="skills-toolbar">
        <label htmlFor="skill-query">Search the stack</label>
        <input
          id="skill-query"
          type="search"
          value={skillSearch}
          onChange={(event) => setSkillSearch(event.target.value)}
          placeholder="e.g. Next.js, ViT, PostgreSQL"
        />
      </div>
      <span role="status" className={matches ? "sr-only" : ""}>
        {matches
          ? matches + " matching skills"
          : "No matching skills. Try another term."}
      </span>
      <div className="skills-grid">
        {groups.map(({ name, items }) => {
          if (!items.length) return null;
          return (
            <div className="skill-group" key={name}>
              <h3>{name}</h3>
              <div>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
