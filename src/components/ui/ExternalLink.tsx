import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Link that leaves the site: opens in a new tab and says so to screen readers. */
export function ExternalLink({
  href,
  children,
  className,
  icon = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cn("inline-flex items-center gap-1", className)}>
      {children}
      {icon && <Icon name="arrow-up-right" className="shrink-0" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
