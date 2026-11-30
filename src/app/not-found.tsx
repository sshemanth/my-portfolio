import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="shell py-24 lg:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-[16ch] text-h1 text-balance">This page does not exist.</h1>
      <p className="measure mt-6 text-body-lg text-ink-2">The address may have changed when the site was rebuilt.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("primary")}>
          Go to the home page
        </Link>
        <Link href="/#work" className={buttonClass("secondary")}>
          See the work
        </Link>
      </div>
    </main>
  );
}
