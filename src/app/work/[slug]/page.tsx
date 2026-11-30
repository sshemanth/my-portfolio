import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FigureGrid } from "@/components/charts/FigureGrid";
import { withArrows } from "@/components/ui/Arrow";
import { buttonClass } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { domains } from "@/content/profile";
import { getProject, neighbours, projects } from "@/content/projects";
import { asset } from "@/lib/asset";
import { socialImage } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/work/${project.slug}/`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.title, description: project.summary, url, images: [socialImage] },
  };
}

/** One part of the case study: label in the left margin, content on the 9-column measure. */
function Block({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-hairline py-10 lg:grid-cols-12 lg:gap-6 lg:py-14">
      <h2 id={id} className="eyebrow lg:col-span-3 lg:pt-1">
        {label}
      </h2>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { previous, next } = neighbours(project.slug);

  return (
    <main id="main">
      <article>
        <header className="shell pt-10 pb-12 lg:pt-16 lg:pb-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-small text-ink-2 transition-colors duration-200 ease-swift hover:text-ink"
          >
            <Icon name="arrow-left" />
            All work
          </Link>

          <p className="eyebrow mt-10">
            <span className="text-ink">{project.index}</span>
            <span aria-hidden="true"> / </span>
            {domains[project.domain]}
            <span aria-hidden="true"> / </span>
            {project.status}
          </p>
          <h1 className="mt-4 max-w-[22ch] text-h1 text-balance">{project.title}</h1>
          <p className="measure mt-6 text-body-lg text-pretty text-ink-2">{project.summary}</p>
          <p className="mt-4 text-small text-ink-2">
            {project.context} · {project.year}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {project.links.map((link, i) => (
              <li key={link.href}>
                <ExternalLink href={link.href} className={buttonClass(i === 0 ? "primary" : "secondary")}>
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-hairline bg-hairline lg:grid-cols-4">
            {project.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end bg-surface p-4 sm:p-6">
                <dt className="mt-2 text-small text-ink-2">{fact.label}</dt>
                <dd className="font-mono text-h3 font-medium text-ink">{withArrows(fact.value)}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="shell">
          <Block id="problem" label="Problem">
            <div className="space-y-4">
              {project.problem.map((paragraph, i) => (
                <p key={paragraph} className={i === 0 ? "measure text-body-lg text-pretty" : "measure text-pretty text-ink-2"}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Block>

          <Block id="approach" label="Approach">
            <ol className="grid gap-x-6 gap-y-8 md:grid-cols-2">
              {project.approach.map((step, i) => (
                <li key={step.title} className="border-t border-hairline-strong pt-4">
                  <p className="font-mono text-tag text-ink-3">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-body font-semibold text-balance">{step.title}</h3>
                  <p className="mt-2 text-small text-pretty text-ink-2">{step.body}</p>
                </li>
              ))}
            </ol>

            {project.image && (
              <figure className="mt-10">
                <a
                  href={asset(`${project.image.src}-1600.jpg`)}
                  className="block overflow-hidden rounded-md border border-hairline bg-white"
                >
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={`${asset(`${project.image.src}-800.webp`)} 800w, ${asset(`${project.image.src}-1600.webp`)} 1600w`}
                      sizes="(min-width: 1024px) 860px, 100vw"
                    />
                    {/* Static export: the files are pre-sized by scripts/build-figures.mjs, so a plain img is right here. */}
                    <img
                      src={asset(`${project.image.src}-1600.jpg`)}
                      srcSet={`${asset(`${project.image.src}-800.jpg`)} 800w, ${asset(`${project.image.src}-1600.jpg`)} 1600w`}
                      sizes="(min-width: 1024px) 860px, 100vw"
                      width={project.image.width}
                      height={project.image.height}
                      alt={project.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </picture>
                </a>
                <figcaption className="measure mt-3 text-small text-ink-2">{project.image.caption}</figcaption>
              </figure>
            )}
          </Block>

          <Block id="results" label="Results">
            <p className="measure text-body-lg text-pretty">{project.results.lede}</p>
            <div className="mt-8">
              <FigureGrid figures={project.results.figures} />
            </div>
          </Block>

          {project.followUp && (
            <Block id="follow-up" label="Follow-up">
              <h3 className="max-w-[26ch] text-h2 text-balance">{project.followUp.title}</h3>
              <p className="measure mt-4 text-pretty text-ink-2">{project.followUp.lede}</p>
              <div className="mt-8">
                <FigureGrid figures={project.followUp.figures} />
              </div>
              <p className="measure mt-6 text-pretty text-ink-2">{project.followUp.closing}</p>
            </Block>
          )}

          <Block id="limits" label="Limits">
            <p className="measure text-body-lg text-pretty">What this work did not show.</p>
            <ol className="measure mt-6 border-b border-hairline">
              {project.limits.map((limit, i) => (
                <li key={limit} className="grid grid-cols-[2rem_1fr] gap-2 border-t border-hairline py-3">
                  <span aria-hidden="true" className="pt-0.5 font-mono text-tag text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-small text-pretty text-ink-2">{limit}</span>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="stack" label="Stack">
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </article>

      <nav aria-label="More case studies" className="border-t border-hairline bg-surface">
        <div className="shell grid gap-px bg-hairline md:grid-cols-2">
          {[
            { label: "Previous", project: previous, icon: "arrow-left" as const },
            { label: "Next", project: next, icon: "arrow-right" as const },
          ].map((item) => (
            <Link
              key={item.label}
              href={`/work/${item.project.slug}/`}
              className="group bg-surface py-8 transition-colors duration-200 ease-swift md:px-6 md:first:pl-0 md:last:pr-0 md:last:text-right"
            >
              <p className="eyebrow inline-flex items-center gap-2">
                {item.icon === "arrow-left" && <Icon name="arrow-left" />}
                {item.label} / {item.project.index}
                {item.icon === "arrow-right" && <Icon name="arrow-right" />}
              </p>
              <p className="mt-3 text-h3 text-balance transition-colors duration-200 ease-swift group-hover:text-accent">
                {item.project.cardTitle}
              </p>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
