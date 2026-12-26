import { ArrowUpRight } from "lucide-react";
import type { PortfolioLink } from "../types";
export function ExternalLink({ href, label }: PortfolioLink) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {label} <ArrowUpRight size={15} />
    </a>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
