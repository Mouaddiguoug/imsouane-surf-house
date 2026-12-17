import type { CSSProperties, ReactNode } from "react";

type Props = {
  id?: string;
  className?: string;
  /** id of the heading that names the section. */
  labelledBy?: string;
  label?: string;
  /** No top padding: used after a separator or to continue the previous section. */
  flush?: boolean;
  style?: CSSProperties;
  children: ReactNode;
};

export function Section({
  id,
  className = "sect",
  labelledBy,
  label,
  flush,
  style,
  children,
}: Props) {
  return (
    <section
      className={className}
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      style={flush ? { paddingTop: 0, ...style } : style}
    >
      {children}
    </section>
  );
}
