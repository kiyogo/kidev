import type { MetadataRoute } from "next";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";

const BASE = "https://kiyodev.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/ecosystem", "/lab", "/stack", "/manifesto", "/connect"].map(
    (route) => ({
      url: `${BASE}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.85,
    })
  );

  const productRoutes = ECOSYSTEM_PRODUCTS.map((p) => ({
    url: `${BASE}/ecosystem/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
