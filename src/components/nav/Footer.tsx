import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profiles, site } from "@/content/profile";

export function Footer() {
  return (
    <footer data-no-print className="border-t border-hairline">
      <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-small font-semibold">{site.name}</p>
          <p className="mt-1 text-small text-ink-2">
            © {site.year} · {site.location} · Set in Geist and JetBrains Mono
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-small">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <ExternalLink href={profile.href} className="link" icon={false}>
                {profile.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <Link href="/cv/" className="link inline-flex items-center">
              CV
            </Link>
          </li>
          <li>
            <ExternalLink href={site.source} className="link" icon={false}>
              Source
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
