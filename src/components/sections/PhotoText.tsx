import type { ReactNode } from "react";
import { Photo, type PictureProps } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/text";

type Props = {
  image: PictureProps;
  kick: ReactNode;
  title: ReactNode;
  titleId: string;
  /** Photo on the right. */
  reverse?: boolean;
  children: ReactNode;
};

/** Photo on one side, text on the other. */
export function PhotoText({ image, kick, title, titleId, reverse, children }: Props) {
  return (
    <div className={reverse ? "two rev" : "two"}>
      <Photo {...image} />
      <div>
        <Kicker>{kick}</Kicker>
        <h2 className="h2 rv" id={titleId}>
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
