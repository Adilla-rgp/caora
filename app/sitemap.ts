import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { publishedProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/saude`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    ...publishedProjects.map((p) => ({
      url: `${siteConfig.url}/projetos/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
