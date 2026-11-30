"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { copyText, toast } from "@/lib/events";
import { Icon } from "./Icon";

type Props = {
  /** What lands on the clipboard. */
  text: string;
  /** Visible label. It does not change on copy, so the button never resizes. */
  label: ReactNode;
  /** Announced and shown in the toast after a successful copy. */
  message: string;
  className?: string;
};

export function CopyButton({ text, label, message, className }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    const ok = await copyText(text);
    toast(ok ? message : "Copying is blocked in this browser.");
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <Icon name={copied ? "check" : "copy"} className={copied ? "text-accent" : undefined} />
      {label}
    </button>
  );
}
