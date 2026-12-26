import { BookOpen, Mail, Phone } from "lucide-react";
import { resumeData } from "../data";
import { copy } from "../portfolio";

export function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <div>
          <span className="eyebrow">{copy.contact.label}</span>
          <h2>{copy.contact.title}</h2>
          <p>{copy.contact.availability}</p>
          <div className="contact-details">
            <a href={`mailto:${resumeData.email}`}>
              <Mail size={16} /> {resumeData.email}
            </a>
            <a href={`tel:${resumeData.phone.replace(/\s/g, "")}`}>
              <Phone size={16} /> {resumeData.phone}
            </a>
            <a
              href={resumeData.socials.medium}
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen size={16} /> Medium
            </a>
          </div>
        </div>
        <div className="contact-actions">
          <a
            className="button button-primary"
            href={`mailto:${resumeData.email}`}
          >
            <Mail size={17} /> {copy.contact.action}
          </a>
        </div>
      </div>
    </section>
  );
}
