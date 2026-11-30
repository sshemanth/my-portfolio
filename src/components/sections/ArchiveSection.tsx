"use client";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useFilter } from "@/components/work/FilterContext";
import { ActiveTag, TagButton } from "@/components/work/TagButton";
import { archive } from "@/content/archive";
import { domains, site } from "@/content/profile";

/** Compact index of the smaller repositories. Shares the stack filter with the case studies. */
export function ArchiveSection() {
  const { tag } = useFilter();
  const rows = tag ? archive.filter((item) => item.tags.includes(tag)) : archive;

  return (
    <section id="archive" aria-labelledby="archive-title" className="border-t border-hairline">
      <div className="shell py-16 lg:py-24">
        <SectionHeader id="archive-title" label="03 Archive" title="Open source and smaller builds.">
          <p className="measure mt-4 text-ink-2">
            Challenge entries, coursework and utilities. Press a stack tag anywhere on this page to filter this list and
            the case studies together.
          </p>
        </SectionHeader>

        {tag && (
          <div className="mt-8">
            <ActiveTag />
          </div>
        )}

        <ul className="mt-8 border-t border-hairline">
          {rows.map((item) => (
            <li
              key={item.repo}
              className="group relative grid gap-x-6 gap-y-3 border-b border-hairline py-5 transition-colors duration-200 ease-swift hover:bg-surface lg:grid-cols-12"
            >
              <p className="eyebrow lg:col-span-3 lg:pt-1">
                <span className="text-ink">{item.year}</span>
                <span aria-hidden="true"> / </span>
                {domains[item.domain]}
              </p>
              <div className="lg:col-span-6">
                <h3 className="text-body font-semibold">
                  <ExternalLink
                    href={item.href}
                    className="transition-colors duration-200 ease-swift after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {item.name}
                  </ExternalLink>
                </h3>
                <p className="mt-1 text-small text-pretty text-ink-2">{item.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-1.5 lg:col-span-3 lg:justify-end">
                {item.tags.map((itemTag) => (
                  <li key={itemTag}>
                    <TagButton tag={itemTag} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {rows.length === 0 && <p className="mt-6 text-ink-2">Nothing in the archive uses {tag}.</p>}

        <p className="mt-6 text-small text-ink-2">
          Everything else is on{" "}
          <ExternalLink href={site.github} className="link font-medium text-ink">
            GitHub
          </ExternalLink>
          .
        </p>
      </div>
    </section>
  );
}
