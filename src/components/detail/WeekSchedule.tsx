"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Track = {
  id: string;
  label: string;
  days: { day: string; surf: ReactNode; other: ReactNode }[];
};

type Props = { label: string; columns: [string, string, string]; tracks: Track[] };

/** Day-by-day programme with one tab per track. */
export function WeekSchedule({ label, columns, tracks }: Props) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : tracks.length - 1;
    const next = (selected + step) % tracks.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label}>
        {tracks.map((track, i) => (
          <button
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${track.id}`}
            aria-selected={i === selected}
            aria-controls={`wk-${track.id}`}
            tabIndex={i === selected ? undefined : -1}
            onClick={() => setSelected(i)}
            onKeyDown={onKeyDown}
            key={track.id}
          >
            {track.label}
          </button>
        ))}
      </div>
      {tracks.map((track, i) => (
        <div
          className="week"
          id={`wk-${track.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${track.id}`}
          hidden={i !== selected}
          key={track.id}
        >
          <div className="row h">
            {columns.map((column) => (
              <div key={column}>{column}</div>
            ))}
          </div>
          {track.days.map((day, d) => (
            <div className="row" key={d}>
              <div className="d">{day.day}</div>
              <div>{day.surf}</div>
              <div>{day.other}</div>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
