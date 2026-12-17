import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";

/** Magazine-style photo album. */
export function PhotoArchive({ credit, children }: { credit?: string; children: ReactNode }) {
  return (
    <div className="mag archive">
      {children}
      {credit && <p className="credit">{credit}</p>}
    </div>
  );
}

const layouts = {
  full: "full",
  portraits: "dip",
  landscapes: "dipw",
  "wide-left": "asym",
  "wide-right": "asymr",
  trio: "trio",
  "date-right": "feat",
  "date-left": "featr",
} as const;

export function ArchiveRow({
  layout,
  children,
}: {
  layout: keyof typeof layouts;
  children: ReactNode;
}) {
  return <div className={`row ${layouts[layout]}`}>{children}</div>;
}

type ArchivePhotoProps = {
  src: string;
  alt: string;
  /** Shown in bold before the caption. */
  year?: string;
  /** The caption repeats the alt text. Off when an ArchiveDate sits next to the photo. */
  caption?: boolean;
};

export function ArchivePhoto({ src, alt, year, caption = true }: ArchivePhotoProps) {
  return (
    <figure className="rv">
      <Photo src={src} alt={alt} reveal={false} />
      {caption && (
        <figcaption>
          {year && (
            <>
              <b>{year}</b> ·{" "}
            </>
          )}
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

export function ArchiveDate({ year, children }: { year: string; children: ReactNode }) {
  return (
    <aside className="rv">
      <p className="yr">{year}</p>
      <p className="yr-cap">{children}</p>
    </aside>
  );
}
