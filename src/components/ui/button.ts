import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm text-small font-medium whitespace-nowrap transition-colors duration-200 ease-swift";

const variants = {
  primary: "bg-ink text-white hover:bg-accent",
  secondary: "border border-hairline-strong bg-surface text-ink hover:border-ink",
};

const sizes = {
  md: "h-11 px-5",
  sm: "h-9 px-3",
};

/** Shared button look, for links and buttons alike. */
export const buttonClass = (variant: keyof typeof variants = "primary", size: keyof typeof sizes = "md") =>
  cn(base, variants[variant], sizes[size]);
