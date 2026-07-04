import type { MetadataRoute } from "next";
import { SITE_URL, projectsMeta } from "@/lib/projects-meta";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = projectsMeta.map((project) => ({
    url: `${SITE_URL}/project/${project.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/project`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/resume`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...projectPages,
  ];
}
