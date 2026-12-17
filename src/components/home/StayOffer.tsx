"use client";

import { useState, type ReactNode } from "react";
import { Button, TextLink } from "@/components/ui/links";

type Props = {
  id: string;
  name: string;
  tag: string;
  summary: string;
  price: string;
  /** Extra line in the phone summary. */
  extra?: string;
  points: string[];
  action: { label: string; href: string };
  more: { label: string; href: string };
  /** Small print under the buttons. */
  children?: ReactNode;
};

/** Offer card. On phones it collapses to a summary that opens on tap; CSS always shows it in full on larger screens. */
export function StayOffer({
  id,
  name,
  tag,
  summary,
  price,
  extra,
  points,
  action,
  more,
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  return (
    <article className="hb-offer" aria-labelledby={`${id}-h`}>
      <button
        className="hb-sum"
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-det`}
        onClick={() => setOpen(!open)}
      >
        <span className="st" id={`${id}-h`}>
          {name}
        </span>
        <span className="sl">{summary}</span>
        <span className="sp">{price}</span>
        {extra && <span className="sx">{extra}</span>}
        <span className="si" aria-hidden="true">
          +
        </span>
      </button>
      <div className="hb-head">
        <p className="tag">{tag}</p>
        <h3>{name}</h3>
        <p className="line">{summary}</p>
      </div>
      <div className="hb-det" id={`${id}-det`} hidden={!open}>
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="pr desk">{price}</p>
        <div className="acts">
          <Button href={action.href} arrow>
            {action.label}
          </Button>
          <TextLink href={more.href}>{more.label}</TextLink>
        </div>
        {children && <p className="lbx">{children}</p>}
      </div>
    </article>
  );
}
