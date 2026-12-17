import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export type SmartLinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

/** Internal routes use next/link; anchors, mailto and external URLs stay plain links. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} rel={href.startsWith("http") ? "noopener" : undefined} {...props} />;
}
