type Chapter = { href: string; number: string; title: string; text: string };

export function ChapterNav({ label, chapters }: { label: string; chapters: Chapter[] }) {
  return (
    <nav className="toc rv" aria-label={label}>
      {chapters.map((chapter) => (
        <a href={chapter.href} key={chapter.href}>
          <p className="n">{chapter.number}</p>
          <p className="h">{chapter.title}</p>
          <p className="d">{chapter.text}</p>
        </a>
      ))}
    </nav>
  );
}

type ChapterTitleProps = { id: string; number: string; title: string; text: string };

export function ChapterTitle({ id, number, title, text }: ChapterTitleProps) {
  return (
    <section className="chap" id={id} aria-labelledby={`h-${id}`}>
      <p className="n rv">{number}</p>
      <h2 className="rv" id={`h-${id}`}>
        {title}
      </h2>
      <p className="rv">{text}</p>
    </section>
  );
}
