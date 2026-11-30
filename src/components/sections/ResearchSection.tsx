import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Row } from "@/components/ui/Row";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { artifacts, currentWork, experience, methodNotes, publication, software } from "@/content/research";

/** Publication, archived software, current work and the rules every result here follows. */
export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-title" className="border-t border-hairline bg-surface">
      <div className="shell py-16 lg:py-24">
        <SectionHeader id="research-title" label="02 Research" title="Published, archived, and in progress." />

        <div className="mt-10">
          <Row label={`Publication / ${publication.year}`}>
            <p className="measure text-h3 text-balance">{publication.title}</p>
            <p className="measure mt-3 text-small text-ink-2">
              {publication.authors} ({publication.year}). {publication.venue}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {publication.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} className={buttonClass("secondary", "sm")}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
              <li>
                <CopyButton
                  text={publication.bibtex}
                  label="Copy BibTeX"
                  message="BibTeX copied"
                  className={buttonClass("secondary", "sm")}
                />
              </li>
              <li>
                <Link href={publication.caseStudy} className={buttonClass("primary", "sm")}>
                  Case study
                  <Icon name="arrow-right" />
                </Link>
              </li>
            </ul>
          </Row>

          <Row label="Software / DOI">
            <ul className="grid gap-6 md:grid-cols-2">
              {software.map((item) => (
                <li key={item.doi}>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-small text-ink-2">{item.detail}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-small">
                    <ExternalLink href={item.href} className="link font-mono text-ink">
                      {item.doi}
                    </ExternalLink>
                    <Link href={item.caseStudy} className="link text-ink-2">
                      Case study
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Current work">
            <p className="inline-flex items-center gap-2 rounded-xs bg-accent-tint px-2 py-1 font-mono text-tag text-accent-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {currentWork.status}
            </p>
            <p className="measure mt-4 text-h3 text-balance">{currentWork.title}</p>
            {currentWork.body.map((paragraph) => (
              <p key={paragraph} className="measure mt-3 text-pretty text-ink-2">
                {paragraph}
              </p>
            ))}
          </Row>

          <Row label="Experience">
            <ul className="space-y-6">
              {experience.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold">{item.title}</p>
                  <p className="measure mt-1 text-small text-pretty text-ink-2">{item.detail}</p>
                  <Link href={item.href} className="link mt-3 inline-block text-small text-ink-2">
                    Case study
                  </Link>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Method">
            <ol className="grid gap-6 md:grid-cols-3">
              {methodNotes.map((note, i) => (
                <li key={note.title}>
                  <p className="font-mono text-tag text-ink-3">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-3 font-semibold text-balance">{note.title}</p>
                  <p className="mt-2 text-small text-pretty text-ink-2">{note.body}</p>
                </li>
              ))}
            </ol>
          </Row>

          <Row label="Reusable code">
            <ul className="measure divide-y divide-hairline border-b border-hairline">
              {artifacts.map((item) => (
                <li key={item.href}>
                  <ExternalLink
                    href={item.href}
                    className="flex justify-between gap-4 py-3 text-small text-ink-2 transition-colors duration-200 ease-swift first:pt-0 hover:text-accent"
                  >
                    {item.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </Row>
        </div>
      </div>
    </section>
  );
}
