import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/ui/Magnetic";
import { hero, site } from "@/content/profile";

/** First screen: the claim, who is making it, and three results that back it. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="shell pt-14 pb-16 lg:pt-24 lg:pb-24">
      <p className="eyebrow">
        {site.name}
        <span aria-hidden="true"> / </span>
        {site.role}
      </p>

      <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-8">
          <h1 id="hero-title" className="max-w-[12ch] text-display text-balance">
            {hero.headline.slice(0, -1).join(" ")} <span className="text-accent">{hero.headline.at(-1)}</span>
          </h1>
          <p className="measure mt-8 text-body-lg text-pretty text-ink-2">{hero.lede}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#work" className={buttonClass("primary")}>
                View the work
                <Icon name="arrow-right" />
              </a>
            </Magnetic>
            <Magnetic>
              <CopyButton
                text={site.email}
                message="Email copied"
                className={buttonClass("secondary")}
                label={
                  <>
                    <span className="sm:hidden">Copy email</span>
                    <span className="hidden font-mono sm:inline">{site.email}</span>
                  </>
                }
              />
            </Magnetic>
          </div>
        </div>

        <dl className="lg:col-span-4 lg:self-end">
          {hero.meta.map((item, i) => (
            <div key={item.key} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-hairline py-3 last:border-b">
              <dt className="eyebrow pt-0.5">{item.key}</dt>
              <dd className="flex items-baseline gap-2 text-small text-ink">
                {i === 0 && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 -translate-y-px rounded-full bg-accent" />}
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ul
        aria-label="Headline results"
        className="mt-16 grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline md:grid-cols-3"
      >
        {hero.proof.map((item) => (
          <li key={item.href} className="bg-surface">
            <Link
              href={item.href}
              className="group flex h-full flex-col p-6 transition-colors duration-200 ease-swift hover:bg-canvas"
            >
              <p className="font-mono text-metric text-ink">
                {item.from && (
                  <>
                    <span className="text-ink-3">{item.from}</span>
                    <span className="text-ink-3">
                      <Arrow />
                    </span>
                    <span className="sr-only"> to </span>
                  </>
                )}
                {item.value}
              </p>
              <p className="mt-3 flex-1 text-small text-pretty text-ink-2">{item.label}</p>
              <p className="mt-5 inline-flex items-center gap-1 text-small font-medium text-ink transition-colors duration-200 ease-swift group-hover:text-accent">
                Read the case study
                <Icon name="arrow-right" className="transition-transform duration-200 ease-swift group-hover:translate-x-0.5" />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
