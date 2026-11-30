import { profiles, sections, site } from "@/content/profile";
import { projects } from "@/content/projects";
import { publication } from "@/content/research";

export type Command = {
  id: string;
  group: "Go to" | "Case studies" | "Actions" | "Links";
  label: string;
  /** Shown on the right: where it goes or what it does. */
  hint: string;
  /** Extra words the search should match. */
  keywords?: string;
  run:
    | { kind: "route"; href: string }
    | { kind: "open"; href: string }
    | { kind: "mail"; href: string }
    | { kind: "copy"; text: string; message: string };
};

export const groups: Command["group"][] = ["Go to", "Case studies", "Actions", "Links"];

export const commands: Command[] = [
  { id: "home", group: "Go to", label: "Home", hint: "Top of page", run: { kind: "route", href: "/" } },
  ...sections.map(
    (section): Command => ({
      id: `section-${section.id}`,
      group: "Go to",
      label: section.label,
      hint: "Section",
      run: { kind: "route", href: `/#${section.id}` },
    }),
  ),
  { id: "contact", group: "Go to", label: "Contact", hint: "Section", keywords: "email hire phd", run: { kind: "route", href: "/#contact" } },
  { id: "cv", group: "Go to", label: "CV", hint: "Page", keywords: "resume curriculum vitae print pdf", run: { kind: "route", href: "/cv/" } },

  ...projects.map(
    (project): Command => ({
      id: `work-${project.slug}`,
      group: "Case studies",
      label: project.cardTitle,
      hint: project.index,
      keywords: `${project.title} ${project.tags.join(" ")} ${project.status}`,
      run: { kind: "route", href: `/work/${project.slug}/` },
    }),
  ),

  { id: "copy-email", group: "Actions", label: "Copy email address", hint: "Copy", keywords: site.email, run: { kind: "copy", text: site.email, message: "Email copied" } },
  { id: "send-email", group: "Actions", label: "Write an email", hint: "Mail", keywords: "contact message", run: { kind: "mail", href: `mailto:${site.email}` } },
  { id: "copy-bibtex", group: "Actions", label: "Copy BibTeX for the MICCAI 2026 paper", hint: "Copy", keywords: "cite citation reference", run: { kind: "copy", text: publication.bibtex, message: "BibTeX copied" } },

  { id: "paper", group: "Links", label: "MICCAI 2026 paper", hint: "PDF", keywords: "publication brats", run: { kind: "open", href: publication.links[0].href } },
  ...profiles.map(
    (profile): Command => ({
      id: `profile-${profile.label}`,
      group: "Links",
      label: profile.label,
      hint: "Profile",
      run: { kind: "open", href: profile.href },
    }),
  ),
  { id: "source", group: "Links", label: "Source code for this site", hint: "GitHub", keywords: "repository", run: { kind: "open", href: site.source } },
];

/** Every word typed must appear somewhere in the command's label, group or keywords. */
export function search(query: string): Command[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return commands;
  return commands.filter((command) => {
    const haystack = `${command.label} ${command.group} ${command.keywords ?? ""}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}
