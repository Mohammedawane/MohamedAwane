import type { MetadataRoute } from "next";
import { FORMATIONS } from "@/app/data/formations";
import { UPCOMING } from "@/app/data/upcoming";

const BASE_URL = "https://www.nexo-skills.com/fr";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    ...FORMATIONS.map((f) => ({
      url: `${BASE_URL}/${f.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...UPCOMING.map((f) => ({
      url: `${BASE_URL}/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${BASE_URL}/entreprise`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
