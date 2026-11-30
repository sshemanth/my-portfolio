import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { contact, profiles, site } from "@/content/profile";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-hairline">
      <div className="shell py-20 lg:py-32">
        <p className="eyebrow">05 Contact</p>
        <h2 id="contact-title" className="mt-6 max-w-[18ch] text-h1 text-balance">
          {contact.heading}
        </h2>
        <p className="measure mt-6 text-body-lg text-pretty text-ink-2">{contact.body}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <CopyButton
              text={site.email}
              message="Email copied"
              className={buttonClass("primary")}
              label={
                <>
                  <span className="sm:hidden">Copy email</span>
                  <span className="hidden font-mono sm:inline">{site.email}</span>
                </>
              }
            />
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${site.email}`} className={buttonClass("secondary")}>
              Write an email
            </a>
          </Magnetic>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-small">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <ExternalLink href={profile.href} className="link text-ink-2">
                {profile.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
