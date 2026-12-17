type Day = { day: string; sessions: 0 | 1 | 2; note: string };

/** One dot per surf session; an empty dot marks the rest day. */
export function WeekRhythm({ days }: { days: Day[] }) {
  return (
    <ul className="dots rv">
      {days.map(({ day, sessions, note }) =>
        sessions === 0 ? (
          <li className="rest" key={day}>
            <b>{day}</b>
            <i aria-hidden="true" />
            <br />
            {note}
          </li>
        ) : (
          <li key={day}>
            <b>{day}</b>
            <span className="vh">{note}</span>
            {Array.from({ length: sessions }, (_, i) => (
              <i aria-hidden="true" key={i} />
            ))}
          </li>
        ),
      )}
    </ul>
  );
}
