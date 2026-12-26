import { copy } from "../portfolio";

export function Highlights() {
  return (
    <section
      className="credibility section-wrap"
      aria-label="Professional highlights"
    >
      {copy.highlights.items.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </section>
  );
}
