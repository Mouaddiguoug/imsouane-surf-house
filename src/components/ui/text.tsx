import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";

type P = ComponentPropsWithoutRef<"p">;

export function Kicker(props: P) {
  return <p className="kick rv" {...props} />;
}

export function Lead(props: P) {
  return <p className="lead rv" {...props} />;
}

export function Body(props: P) {
  return <p className="d rv" {...props} />;
}

export function Note({ centered, ...props }: P & { centered?: boolean }) {
  return <p className={cx("note", centered && "c")} {...props} />;
}

export function Separator() {
  return <hr className="sep" aria-hidden="true" />;
}

type Spaced = { spacing: number; children: ReactNode };

/** Centred link or button under a section. */
export function CenteredAction({ spacing, children }: Spaced) {
  return (
    <p className="c rv" style={{ marginTop: spacing }}>
      {children}
    </p>
  );
}

/** Outlined box for information that is still provisional. */
export function StatusNote({ spacing, centered, children }: Spaced & { centered?: boolean }) {
  return (
    <p
      className={cx("status rv", centered && "c")}
      style={{ marginTop: spacing, textAlign: centered ? "center" : undefined }}
    >
      {children}
    </p>
  );
}
