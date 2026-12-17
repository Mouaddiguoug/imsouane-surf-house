"use client";

import { useRef } from "react";
import { Photo, type PictureProps } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/text";

type Moment = { image: PictureProps; day: string; title: string; text: string };

type Props = {
  kick: string;
  title: string;
  labels: { track: string; previous: string; next: string };
  moments: Moment[];
};

/** Horizontal strip of the week, moved by swipe, arrows or keyboard. */
export function WeekTrack({ kick, title, labels, moments }: Props) {
  const track = useRef<HTMLDivElement>(null);

  const move = (direction: 1 | -1, behavior?: ScrollBehavior) => {
    const card = track.current?.querySelector(".card");
    if (!card) return;
    const left = direction * (card.getBoundingClientRect().width + 28);
    track.current?.scrollBy({ left, behavior });
  };
  const onArrow = (direction: 1 | -1) => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    move(direction, reduced ? "auto" : "smooth");
  };

  return (
    <section className="wk" id="week" style={{ paddingTop: 0 }} aria-labelledby="h-wk">
      <div className="top">
        <div>
          <Kicker>{kick}</Kicker>
          <h2 className="h2 rv" id="h-wk">
            {title}
          </h2>
        </div>
        <div className="arrows">
          <button type="button" id="prev" aria-label={labels.previous} onClick={() => onArrow(-1)}>
            ←
          </button>
          <button type="button" id="next" aria-label={labels.next} onClick={() => onArrow(1)}>
            →
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="track"
        id="track"
        tabIndex={0}
        role="region"
        aria-label={labels.track}
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }}
      >
        {moments.map((moment) => (
          <article className="card" key={moment.title}>
            <Photo {...moment.image} reveal={false} />
            <p className="day">{moment.day}</p>
            <h3>{moment.title}</h3>
            <p>{moment.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
