import type { ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";

type Props = {
  kick: ReactNode;
  title: ReactNode;
  items: { question: string; answer: ReactNode }[];
};

export function Faq({ kick, title, items }: Props) {
  return (
    <section className="faq" style={{ paddingTop: 0 }} aria-labelledby="h-faq">
      <SectionHeading kick={kick} title={title} titleId="h-faq" />
      <div className="list">
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
