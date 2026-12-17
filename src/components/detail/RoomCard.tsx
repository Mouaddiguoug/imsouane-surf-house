import { Photo, type PictureProps } from "@/components/ui/Photo";

type Props = {
  title: string;
  text: string;
  credit?: string;
  image?: PictureProps;
  /** Shown in place of a missing photo. */
  capacity?: { number: string; label: string };
};

export function RoomCard({ title, text, credit, image, capacity }: Props) {
  return (
    <article className={capacity ? "room nophoto rv" : "room rv"}>
      {image && <Photo {...image} reveal={false} />}
      {capacity && (
        <div className="tx" aria-hidden="true">
          <span>{capacity.number}</span>
          <em>{capacity.label}</em>
        </div>
      )}
      <h3>{title}</h3>
      <p>{text}</p>
      {credit && <p className="cr">{credit}</p>}
    </article>
  );
}
