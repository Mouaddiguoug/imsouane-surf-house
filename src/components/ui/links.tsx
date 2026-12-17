import type { ReactNode } from "react";
import { SmartLink, type SmartLinkProps } from "./SmartLink";

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}

type ButtonProps = SmartLinkProps & {
  variant?: "solid" | "outline";
  arrow?: boolean;
  children: ReactNode;
};

export function Button({ variant = "solid", arrow, children, ...props }: ButtonProps) {
  return (
    <SmartLink className={variant === "solid" ? "btn solid" : "btn"} {...props}>
      {children}
      {arrow && (
        <>
          {" "}
          <Arrow />
        </>
      )}
    </SmartLink>
  );
}

/** Small uppercase link with the animated underline. */
export function TextLink(props: SmartLinkProps) {
  return <SmartLink className="lnk" {...props} />;
}

/** Underlined link in running text (detail pages). */
export function InlineLink(props: SmartLinkProps) {
  return <SmartLink className="lnku" {...props} />;
}
