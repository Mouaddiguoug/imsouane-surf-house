import type { ReactNode } from "react";

type StepsProps = {
  items: { number: string; title: ReactNode; text: ReactNode }[];
  /** Smaller numerals, for two-digit numbers. */
  small?: boolean;
};

export function Steps({ items, small }: StepsProps) {
  return (
    <div className="steps">
      {items.map((item) => (
        <div className="rv" key={item.number}>
          <p className="n" style={small ? { fontSize: 30 } : undefined}>
            {item.number}
          </p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

type FiguresProps = {
  items: { value: ReactNode; text: ReactNode }[];
  columns?: number;
  /** The parent section already has side margins. */
  inset?: boolean;
};

/** Row of large figures. */
export function Figures({ items, columns, inset }: FiguresProps) {
  return (
    <div
      className="figs"
      style={
        inset
          ? {
              gridTemplateColumns: columns && `repeat(${columns},1fr)`,
              marginLeft: 0,
              marginRight: 0,
            }
          : undefined
      }
    >
      {items.map((item, i) => (
        <div className="rv" key={i}>
          <p className="n">{item.value}</p>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Same row as Figures, with a short word instead of a figure. */
export function Principles({
  items,
  columns,
}: {
  items: { title: string; text: ReactNode }[];
  columns?: number;
}) {
  return (
    <div
      className="figs"
      style={{
        marginLeft: 0,
        marginRight: 0,
        textAlign: "left",
        gridTemplateColumns: columns && `repeat(${columns},1fr)`,
      }}
    >
      {items.map((item) => (
        <div className="rv" key={item.title}>
          <h3 style={{ fontSize: 26, color: "var(--deep)" }}>{item.title}</h3>
          <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10 }}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Numbered two-column list of values. */
export function ValueList({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="nlist">
      {items.map((item) => (
        <li className="rv" key={item.title}>
          <b>{item.title}</b>
          <span>{item.text}</span>
        </li>
      ))}
    </ol>
  );
}

/** Three short text columns. */
export function Pillars({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <div className="pillars">
      {items.map((item) => (
        <div className="rv" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
