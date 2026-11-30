import type { MetadataRoute } from "next";
import { site } from "@/content/profile";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    ...projects.map((project) => ({ url: `${site.url}/work/${project.slug}/`, priority: 0.8 })),
    { url: `${site.url}/cv/`, priority: 0.5 },
  ];
}
