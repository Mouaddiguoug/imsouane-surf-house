import { Photo, type PictureProps } from "@/components/ui/Photo";

type Item = { image: PictureProps; title: string; text: string };

/** The three training environments. */
export function LandCards({ items }: { items: Item[] }) {
  return (
    <div className="land">
      {items.map((item) => (
        <article key={item.title}>
          <Photo {...item.image} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
