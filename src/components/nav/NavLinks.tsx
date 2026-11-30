"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sections } from "@/content/profile";
import { cn } from "@/lib/cn";

/** Section links. On the home page the link for the section in view is marked as current. */
export function NavLinks() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [inView, setInView] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setInView(entry.target.id);
        }
      },
      // A thin band just above the middle of the viewport decides which section is current.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [onHome]);

  const current = onHome ? inView : pathname.startsWith("/work") ? "work" : null;

  return (
    <ul className="flex items-center gap-1">
      {sections.map((section) => {
        const active = current === section.id;
        return (
          <li key={section.id}>
            <Link
              href={`/#${section.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "inline-flex h-9 items-center rounded-sm px-3 text-small transition-colors duration-200 ease-swift",
                active ? "font-medium text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              {section.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
