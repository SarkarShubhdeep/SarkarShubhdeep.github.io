import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Link whose label rolls up to an accent copy on hover. */
export function RollLink({
  children,
  className,
  external,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: string; external?: boolean }) {
  return (
    <a
      className={cn("roll", className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </a>
  );
}
