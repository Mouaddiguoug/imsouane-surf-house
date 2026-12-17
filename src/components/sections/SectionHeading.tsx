import type { CSSProperties, ReactNode } from "react";
import { Kicker } from "@/components/ui/text";

type Props = {
  kick?: ReactNode;
  title: ReactNode;
  titleId: string;
  titleStyle?: CSSProperties;
  children?: ReactNode;
};

/** Centred italic line, large title, then optional lead text. */
export function SectionHeading({ kick, title, titleId, titleStyle, children }: Props) {
  return (
    <div className="mx c">
      {kick && <Kicker>{kick}</Kicker>}
      <h2 className="h2 rv" id={titleId} style={titleStyle}>
        {title}
      </h2>
      {children}
    </div>
  );
}

/** Smaller heading inside a section, above a photo archive. */
export function SubHeading({
  kick,
  title,
  spacing,
}: {
  kick: ReactNode;
  title?: ReactNode;
  spacing: number;
}) {
  return (
    <div className="mx c" style={{ marginTop: spacing }}>
      <Kicker>{kick}</Kicker>
      {title && (
        <h3 className="h2 rv" style={{ fontSize: "clamp(28px,3vw,40px)" }}>
          {title}
        </h3>
      )}
    </div>
  );
}
