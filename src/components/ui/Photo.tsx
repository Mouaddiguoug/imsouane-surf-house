import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

export type PictureProps = {
  src: string;
  alt: string;
  /** Separate crop served up to 720px wide. */
  mobileSrc?: string;
  /** CSS object-position, when the default centre crop is wrong. */
  position?: string;
  /** Load eagerly with high priority (page heroes). */
  priority?: boolean;
};

/** The files in /public/img are already sized and compressed, so they are served as they are. */
export function Picture({ src, alt, mobileSrc, position, priority }: PictureProps) {
  return (
    <picture>
      {mobileSrc && <source media="(max-width:720px)" srcSet={mobileSrc} />}
      <img
        src={src}
        alt={alt}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        style={position ? { objectPosition: position } : undefined}
      />
    </picture>
  );
}

type PhotoProps = PictureProps & {
  className?: string;
  /** Fade in on scroll. Turn off when the parent already does it. */
  reveal?: boolean;
  style?: CSSProperties;
};

export function Photo({ className, reveal = true, style, ...picture }: PhotoProps) {
  return (
    <div className={cx("ph", className, reveal && "rv")} style={style}>
      <Picture {...picture} />
    </div>
  );
}
