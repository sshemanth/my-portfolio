import Link from "next/link";
import { CopyButton } from "@/components/ui/CopyButton";
import { PaletteTrigger } from "@/components/ui/PaletteTrigger";
import { site } from "@/content/profile";
import { NavLinks } from "./NavLinks";

/** Sticky top bar: name, section links, command palette, quick-copy email. */
export function Header() {
  return (
    <header data-no-print className="sticky top-0 z-40 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-small font-semibold tracking-tight whitespace-nowrap">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2">
          <PaletteTrigger />
          <CopyButton
            text={site.email}
            label="Copy email"
            message="Email copied"
            className="hidden h-9 items-center gap-2 rounded-sm bg-ink px-3 text-small font-medium text-white transition-colors duration-200 ease-swift hover:bg-accent lg:inline-flex"
          />
        </div>
      </div>
    </header>
  );
}
