import Link from "next/link";
import { Row } from "@/components/ui/Row";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { about } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-hairline bg-surface">
      <div className="shell py-16 lg:py-24">
        <SectionHeader id="about-title" label="04 About" title={about.heading}>
          <div className="mt-6 space-y-4">
            {about.body.map((paragraph) => (
              <p key={paragraph} className="measure text-pretty text-ink-2">
                {paragraph}
              </p>
            ))}
          </div>
        </SectionHeader>

        <div className="mt-12">
          <Row label="Education">
            <ul className="space-y-5">
              {about.education.map((item) => (
                <li key={item.title} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8rem_1fr]">
                  <p className="font-mono text-small text-ink-2">{item.years}</p>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-small text-ink-2">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Stack">
            <dl className="space-y-4">
              {about.stack.map((group) => (
                <div key={group.title} className="grid gap-x-6 gap-y-2 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-small font-medium sm:pt-0.5">{group.title}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Tag>{item}</Tag>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Row>

          <Row label="CV">
            <Link href="/cv/" className="link font-medium">
              One-page CV, ready to print
            </Link>
          </Row>
        </div>
      </div>
    </section>
  );
}
