import type { ReactNode } from "react";

export function SketchRow({ levels, children }: { levels?: boolean; children: ReactNode }) {
  return <div className={levels ? "trio lv" : "trio"}>{children}</div>;
}

type SketchCardProps = { sketch: ReactNode; label?: string; title?: string; children: ReactNode };

/** Drawing with a short caption. */
export function SketchCard({ sketch, label, title, children }: SketchCardProps) {
  return (
    <figure className="rv">
      {sketch}
      {label && <p className="v2l">{label}</p>}
      <p className="v2c">
        {title && <b>{title}</b>}
        {children}
      </p>
    </figure>
  );
}

/** Drawing with a surf level and what a surfer at that level would say. */
export function LevelCard({
  sketch,
  level,
  children,
}: {
  sketch: ReactNode;
  level: string;
  children: ReactNode;
}) {
  return (
    <figure className="rv">
      {sketch}
      <figcaption>
        <p className="v2l" style={{ marginTop: 0 }}>
          {level}
        </p>
        <p className="say">{children}</p>
      </figcaption>
    </figure>
  );
}
