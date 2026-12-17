import type { ReactNode } from "react";

/** Click-to-open detail under a section. */
export function Disclosure({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="vol2">
      <summary>{summary}</summary>
      <div className="in">{children}</div>
    </details>
  );
}
