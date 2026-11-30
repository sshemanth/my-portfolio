import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { withArrows } from "@/components/ui/Arrow";
import { PrintButton } from "@/components/ui/PrintButton";
import { about, interests, profiles, site } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience, publication, software } from "@/content/research";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae of ${site.name}: education, research, publication, software and selected work.`,
  alternates: { canonical: "/cv/" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = `cv-${title.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <section aria-labelledby={id} className="grid gap-x-6 gap-y-3 border-t border-hairline py-6 sm:grid-cols-[9rem_1fr] print:grid-cols-[7rem_1fr] print:py-2">
      <h2 id={id} className="eyebrow pt-1">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function CV() {
  return (
    <main id="main" className="shell max-w-[56rem] py-12 lg:py-16 print:max-w-none print:p-0">
      <header className="pb-8 print:pb-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-h1 print:text-h2">{site.name}</h1>
            <p className="mt-3 text-body-lg text-ink-2 print:mt-1 print:text-body">
              Medical image analysis · validation under distribution shift · uncertainty quantification
            </p>
          </div>
          <div data-no-print>
            <PrintButton />
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-mono text-small text-ink-2 print:mt-2">
          <li>
            <a href={`mailto:${site.email}`} className="link text-ink">
              {site.email}
            </a>
          </li>
          <li>{site.location}</li>
          {profiles.map((profile) => (
            <li key={profile.href}>
              <a href={profile.href} className="link">
                {bare(profile.href)}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <Section title="Interests">
        <p className="text-small text-pretty text-ink-2">{interests}</p>
      </Section>

      <Section title="Education">
        <ul className="space-y-3">
          {about.education.map((item) => (
            <li key={item.title}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-semibold">{item.title}</span>
                <span className="font-mono text-small text-ink-2">{item.years}</span>
              </p>
              <p className="text-small text-ink-2">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Research">
        <ul className="space-y-3">
          {experience.map((item) => (
            <li key={item.title}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-semibold">{item.title}</span>
                <span className="font-mono text-small text-ink-2">{item.years}</span>
              </p>
              <p className="text-small text-pretty text-ink-2">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Publication">
        <p className="font-semibold text-balance">{publication.title}</p>
        <p className="mt-1 text-small text-pretty text-ink-2">
          {publication.authors} ({publication.year}). {publication.venue}
        </p>
        <p className="mt-1 font-mono text-small">
          <a href={publication.links[0].href} className="link text-ink-2">
            {bare(publication.links[0].href)}
          </a>
        </p>
      </Section>

      <Section title="Software">
        <ul className="space-y-2">
          {software.map((item) => (
            <li key={item.doi} className="text-small">
              <span className="font-semibold text-ink">{item.title}.</span>{" "}
              <span className="text-ink-2">{item.detail}</span>{" "}
              <a href={item.href} className="link font-mono text-ink-2">
                doi:{item.doi}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Selected work">
        <ul className="divide-y divide-hairline">
          {projects.map((project) => (
            <li key={project.slug} className="grid gap-x-6 gap-y-0.5 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] print:grid-cols-[1fr_auto] print:py-1">
              <p className="text-small">
                <Link href={`/work/${project.slug}/`} className="font-semibold text-ink hover:text-accent">
                  {project.cardTitle}
                </Link>
                <span className="text-ink-2"> · {project.context}</span>
              </p>
              <p className="font-mono text-small whitespace-nowrap text-ink sm:text-right">
                {withArrows(project.metric.from ? `${project.metric.from} → ${project.metric.value}` : project.metric.value)}
              </p>
              <p className="text-small text-ink-2 sm:col-span-2">{project.metric.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-1.5">
          {about.stack.map((group) => (
            <div key={group.title} className="grid gap-x-4 text-small sm:grid-cols-[6.5rem_1fr]">
              <dt className="font-medium">{group.title}</dt>
              <dd className="text-ink-2">{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  );
}
