import type { ReactNode } from "react";
import { Photo, type PictureProps } from "@/components/ui/Photo";
import { cx } from "@/lib/cx";

type GridProps = { columns: 2 | 3 | 4; className?: string; children: ReactNode };

export function CardGrid({ columns, className, children }: GridProps) {
  return <div className={cx(`grid${columns}`, className)}>{children}</div>;
}

type PhotoCardProps = {
  image?: PictureProps;
  tag?: ReactNode;
  title: ReactNode;
  keywords?: ReactNode;
  children: ReactNode;
};

/** Light card, usually led by a photo. */
export function PhotoCard({ image, tag, title, keywords, children }: PhotoCardProps) {
  // Cards without a tag fade in their photo only.
  return (
    <article className={cx("cardx", tag && "rv")}>
      {image && <Photo {...image} reveal={!tag} />}
      {tag && <p className="tag">{tag}</p>}
      <h3 style={tag ? { marginTop: image ? 4 : 6 } : undefined}>{title}</h3>
      <p>{children}</p>
      {keywords && <p className="kw">{keywords}</p>}
    </article>
  );
}

type TextCardProps = {
  id?: string;
  tag?: ReactNode;
  title: ReactNode;
  role?: ReactNode;
  text: ReactNode;
  /** Extra content under the text. */
  children?: ReactNode;
};

/** Text card under a dark rule. */
export function TextCard({ id, tag, title, role, text, children }: TextCardProps) {
  return (
    <article className="vol rv" id={id}>
      {tag && <p className="tag">{tag}</p>}
      <h3>{title}</h3>
      {role && <p className="role">{role}</p>}
      <p>{text}</p>
      {children}
    </article>
  );
}
