import { useState } from "react";
import { ArrowDown, ArrowUpRight, BookOpen, Check, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { competitions, resumeData } from "./data";
import type { ClientProjectDetails, PortfolioLink } from "./types";

type Project = { title: string; tech: string; links?: PortfolioLink[]; description?: string; achievements?: string[]; type: "professional" | "independent"; clientDetails?: ClientProjectDetails };
const projectFilters = [
  ["all", "All Work"],
  ["professional", "Professional · Web Development"],
  ["independent", "Independent & Applied AI"],
] as const;
const primaryProjects: Project[] = [
  ...resumeData.projects.independent.slice(0, 1).map((project) => ({ ...project, type: "independent" as const })),
  ...resumeData.projects.professional.map((project) => ({ ...project, type: "professional" as const })),
  ...resumeData.projects.independent.slice(1).map((project) => ({ ...project, type: "independent" as const })),
];
const navigation = [["About", "about"], ["Experience", "experience"], ["Projects", "projects"], ["Research", "research"], ["Manuscripts", "manuscripts"], ["Skills", "skills"], ["Education", "education"], ["Writing", "writing"], ["Contact", "contact"]];

function ExternalLink({ href, label }: { href: string; label: string; key?: string }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={15} /></a>;
}
function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}
export default function UnifiedApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<(typeof projectFilters)[number][0]>("all");
  const [skillSearch, setSkillSearch] = useState("");
  const visibleProjects = primaryProjects.filter((project) => projectFilter === "all" || project.type === projectFilter);
  const skillGroups: [string, string[]][] = [["Frontend", resumeData.skills.frontend], ["Backend", resumeData.skills.backend], ["Databases", resumeData.skills.databases], ["AI & Automation", resumeData.skills.ai_ml], ["Medical AI", resumeData.skills.medical_ai], ["Deep Learning", resumeData.skills.deep_learning], ["Research", resumeData.skills.research], ["Libraries", resumeData.skills.libraries], ["Programming", resumeData.skills.programming], ["Tools & Delivery", resumeData.skills.tools]];

  return <div className="site-shell">
    <header className="site-nav"><a className="brand" href="#home" onClick={() => setMenuOpen(false)}><span className="brand-mark">SM</span><span>Suhama Mustafa</span></a><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button><nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<div className="nav-socials"><a href={resumeData.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={resumeData.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={resumeData.socials.medium} target="_blank" rel="noreferrer" aria-label="Medium"><BookOpen size={17} /></a></div></nav></header>
    <main>
      <section className="hero section-wrap" id="home"><div className="hero-copy"><div className="eyebrow hero-eyebrow"><MapPin size={14} /> {resumeData.location}</div><h1>{resumeData.name}<span>{resumeData.title}</span></h1><p className="hero-lede">I build production web applications and MCP-powered AI agent skills, and research medical image understanding through computer vision and vision-language models.</p><div className="hero-stack">Next.js <i /> React <i /> Node.js <i /> AI/LLM Integrations <i /> MCP <i /> Computer Vision <i /> Medical VLMs</div><div className="hero-actions"><a className="button button-primary" href="#projects">View Development Projects <ArrowDown size={16} /></a><a className="button button-outline" href="#research">Explore Research <ArrowDown size={16} /></a><a className="button button-outline" href="#contact">Contact Me <ArrowUpRight size={16} /></a></div>
        <div className="hero-contact"><a href={`mailto:${resumeData.email}`}><Mail size={15} /> {resumeData.email}</a><a href={resumeData.socials.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href={resumeData.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a><a href={resumeData.socials.medium} target="_blank" rel="noreferrer"><BookOpen size={15} /> Medium</a></div></div><aside className="hero-aside"><span className="aside-label">Two connected practices</span><strong>Shipping useful systems. Asking better research questions.</strong><p>Full-stack delivery and medical AI research meet in a practice grounded in careful evaluation, usable interfaces, and reliable integrations.</p><span className="availability"><span /> Open to full-stack, backend, AI-integration roles and relevant research collaborations</span></aside></section>
      <section className="credibility section-wrap" aria-label="Professional highlights"><div><span>Development</span><strong>Production web applications</strong></div><div><span>Research</span><strong>Medical AI & vision-language models</strong></div><div><span>Based in</span><strong>Rawalpindi, Pakistan</strong></div></section>
      <section className="section-wrap section-block about-section" id="about"><SectionHeading eyebrow="About" title="A builder with a research lens" copy={resumeData.summary} /><div className="about-grid"><p>I have hands-on experience delivering production web applications using Next.js, React, Node.js, REST APIs, and SQL databases, including government-client systems developed end-to-end. My development work includes JWT authentication, responsive interfaces, database-backed application design, and LLM-powered products using Gemini and Groq.</p><p>I am comfortable with Git-based workflows, code reviews, and Agile delivery. My research focuses on Medical Artificial Intelligence, Computer Vision, Medical Vision-Language Models, Multimodal Learning, and Zero-Shot Medical Image Classification. I explore how visual representations and medical textual knowledge can support adaptive and reliable medical image understanding.</p></div></section>
      <section className="section-wrap section-block" id="experience"><SectionHeading eyebrow="Experience" title="Professional Experience" copy="Software development and design for corporate websites, government-client platforms, and branded digital experiences." /><div className="experience-list">{resumeData.experience.map((experience) => <article className="experience-item" key={`${experience.company}-${experience.period}`}><div className="experience-meta"><span>{experience.period}</span><span>{experience.location}</span></div><div className="experience-body"><h3>{experience.role}</h3><p className="company">{experience.company}</p><ul>{experience.achievements.map((achievement) => <li key={achievement}><Check size={16} />{achievement}</li>)}</ul></div></article>)}</div></section>
      <section className="section-wrap section-block projects-section" id="projects">
        <SectionHeading eyebrow="Development & Applied AI" title="Projects with a clear path from idea to delivery" copy="Public work is linked where verified. Government-client work is described without exposing restricted source code or private material." />
        <div className="filter-row" role="group" aria-label="Filter projects">
          {projectFilters.map(([filter, label]) => (
            <button key={filter} className={projectFilter === filter ? "filter-button active" : "filter-button"} aria-pressed={projectFilter === filter} onClick={() => setProjectFilter(filter)}>
              {label}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => {
            const details = project.clientDetails;

            return <article className="project-card" key={project.title}>
              <div className="project-card-top">
                <span className="project-number">0{index + 1}</span>
                <span className="project-badge">{details ? "Professional client project" : project.title.includes("Care Circle") ? "Applied research" : project.type === "professional" ? "Professional work" : "Independent work"}</span>
              </div>
              <h3>{project.title}</h3>
              {details && <div className="project-meta">{details.role} · {details.period}</div>}
              {details && <img className="project-thumbnail" {...details.thumbnail} loading="lazy" decoding="async" />}
              <p>{project.description}</p>
              {project.achievements && <ul className="project-bullets">{project.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>}
              <div className="tech-list">{project.tech.split(", ").map((technology) => <span key={technology}>{technology}</span>)}</div>
              {details && <details className="project-details">
                <summary>Project details</summary>
                <p>{details.description}</p>
                <ul>{details.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
              </details>}
              <div className="project-links">
                {details && <a className="button button-outline button-small" href={details.liveUrl} target="_blank" rel="noreferrer">
                  Live Website <ArrowUpRight size={15} aria-hidden="true" />
                </a>}
                {project.links?.map((link) => <ExternalLink key={link.href} {...link} />)}
              </div>
            </article>;
          })}
        </div>
      </section>
      <section className="research-band" id="research"><div className="section-wrap research-intro"><SectionHeading eyebrow="Research Profile" title="Medical image understanding, with multimodal context" copy="My research examines multimodal approaches to medical image understanding, particularly the interaction between visual representations and medical textual knowledge. My experience includes medical image classification under severe class imbalance, CNN- and transformer-based vision models, comparative evaluation, and multimodal AI systems." /><div className="research-interests"><span>Research interests</span><div>{["Medical Artificial Intelligence", "Computer Vision", "Medical Vision-Language Models", "Multimodal Learning", "Vision-Language Learning", "Zero-Shot Learning", "Medical Image Analysis", "Deep Learning", "Reliable Machine Learning", "LLM-Assisted Multimodal AI"].map((interest) => <b key={interest}>{interest}</b>)}</div></div></div><div className="section-wrap research-list">{resumeData.research.map((item) => <article className="research-item" key={item.title}><div className="research-copy"><span className="status">{item.status}</span><h3>{item.title}</h3><p>{item.description}</p><small>{item.publication}</small>{item.details && <ul className="detail-list">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}{item.standings && <div className="standings"><span>Challenge standings</span>{item.standings.map((standing) => <b key={standing}>{standing}</b>)}</div>}{item.metrics && <div className="metrics"><span>Internal held-out evaluation</span><div>{item.metrics.map((metric) => <b key={metric.label}><strong>{metric.value}</strong>{metric.label}</b>)}</div></div>}</div>{item.links && <div className="research-links">{item.links.map((link) => <ExternalLink key={link.href} {...link} />)}</div>}</article>)}</div></section>
      <section className="section-wrap section-block manuscripts-section" id="manuscripts"><SectionHeading eyebrow="Research Manuscripts" title="Two first-author manuscripts under review" /><div className="manuscript-grid">{resumeData.manuscripts.map((item) => <article className="manuscript-card" key={item.title}><span className="status">{item.status}</span><h3>{item.title}</h3><p>{item.description}</p><div className="authors"><strong>Authors</strong><span>{item.authors.join(", ")}</span></div></article>)}</div></section>
      <section className="section-wrap section-block skills-section" id="skills"><SectionHeading eyebrow="Toolkit" title="Technical & research skills" copy="A deliberately broad toolkit for building, integrating, evaluating, and communicating technical work." /><div className="skills-toolbar"><span>Search the stack</span><input aria-label="Search skills" value={skillSearch} onChange={(event) => setSkillSearch(event.target.value)} placeholder="e.g. Next.js, ViT, PostgreSQL" /></div><div className="skills-grid">{skillGroups.map(([name, groupItems]) => { const items = groupItems.filter((item) => item.toLowerCase().includes(skillSearch.toLowerCase())); return <div className="skill-group" key={name}><h3>{name}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>; })}</div></section>
      <section className="section-wrap section-block education-section" id="education"><SectionHeading eyebrow="Education" title="Academic foundation" /><div className="education-list">{resumeData.education.map((item) => <article key={item.degree}><GraduationCap size={20} /><div><h3>{item.degree}</h3><p>{item.institution} · {item.location}</p><span>{item.period} · {item.cvData}</span>{item.coursework && <p className="coursework"><strong>Coursework completed:</strong> {item.coursework}</p>}</div></article>)}</div><div className="education-list foundation-list">{resumeData.academicFoundation.map((item) => <article key={item.degree}><GraduationCap size={20} /><div><h3>{item.degree}</h3><p>{item.institution}</p><span>{item.period}</span></div></article>)}</div></section>
      <section className="section-wrap activities section-block"><SectionHeading eyebrow="Additional Work" title="Community and competition work" /><div className="activities-grid">{resumeData.achievements.map((item) => <article key={item.title}><div><span>{item.period}</span><h3>{item.title}</h3></div><p>{item.description}</p>{item.links?.map((link) => <ExternalLink key={link} href={link} label={item.title.includes("Cybersecurity") ? "Event Website" : "Open link"} />)}</article>)}</div></section>
      <section className="section-wrap activities section-block" id="competitions" aria-labelledby="competitions-title">
        <div className="section-heading">
          <h2 id="competitions-title">Hackathons &amp; Competitions</h2>
        </div>
        <div className="activities-grid competition-grid">
          {competitions.map((competition) => (
            <article key={competition.title}>
              <div>
                <span>{competition.date}</span>
                <h3>{competition.title}</h3>
                <p><strong>{competition.distinction}</strong></p>
                {competition.venue && <p>{competition.venue}</p>}
                {competition.description && <p>{competition.description}</p>}
              </div>
              <a
                className="button button-outline"
                href={competition.certificate}
                target="_blank"
                rel="noreferrer"
                aria-label={`View Certificate for ${competition.title} (PDF, opens in a new tab)`}
              >
                View Certificate <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="section-wrap section-block writing-section" id="writing" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Writing &amp; Articles</h2>
          <p>I’m interested in how AI and technology shape healthcare, education, and society.</p>
        </div>
        <a className="button button-outline" href={resumeData.socials.medium} target="_blank" rel="noreferrer">Read my articles on Medium <ArrowUpRight size={16} /></a>
      </section>
      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">Contact & availability</span><h2>Open to thoughtful product engineering and research collaboration.</h2><p>Available for full-stack, backend, and AI-integration roles in Islamabad/Rawalpindi or remotely, as well as relevant research collaborations.</p><div className="contact-details"><a href={`mailto:${resumeData.email}`}><Mail size={16} /> {resumeData.email}</a><a href={`tel:${resumeData.phone.replace(/\s/g, "")}`}><Phone size={16} /> {resumeData.phone}</a><a href={resumeData.socials.medium} target="_blank" rel="noreferrer"><BookOpen size={16} /> Medium</a></div></div><div className="contact-actions"><a className="button button-primary" href={`mailto:${resumeData.email}`}><Mail size={17} /> Email Me</a></div></div></section>
    </main><footer className="footer section-wrap"><span>© {new Date().getFullYear()} Suhama Mustafa</span><div><a href={resumeData.socials.github} target="_blank" rel="noreferrer">GitHub</a><a href={resumeData.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={resumeData.socials.medium} target="_blank" rel="noreferrer">Medium</a><a href={`mailto:${resumeData.email}`}>Email</a></div></footer>
  </div>;
}
