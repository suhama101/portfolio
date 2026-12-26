import { Suspense, useRef, type ReactNode } from "react";
import { useInView } from "motion/react";

export function Deferred({
  children,
  id,
  label,
}: {
  children: ReactNode;
  id: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const fallback = <p role="status">Loading {label}…</p>;
  return (
    <div className="deferred" ref={ref} id={id}>
      {near ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}
