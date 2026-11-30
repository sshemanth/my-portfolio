import Link from "next/link";
import { route } from "@/lib/asset";

/**
 * A page that forwards to its new address. Static hosts cannot send a real
 * redirect, so this uses a meta refresh and leaves a link for anyone it misses.
 */
export function Redirect({ to, label }: { to: string; label: string }) {
  return (
    <main id="main" className="shell py-24">
      <meta httpEquiv="refresh" content={`0; url=${route(to)}`} />
      <p className="eyebrow">Moved</p>
      <h1 className="mt-4 text-h2">This page has a new address.</h1>
      <p className="mt-4 text-ink-2">
        Continue to{" "}
        <Link href={to} className="link text-ink">
          {label}
        </Link>
        .
      </p>
    </main>
  );
}
