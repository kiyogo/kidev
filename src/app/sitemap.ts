import type { MetadataRoute } from "next";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";
import { KIYODEV_POLICIES } from "@/lib/legal-policies";

const BASE = "https://kiyodev.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/services",
    "/order",
    "/ecosystem",
    "/lab",
    "/stack",
    "/manifesto",
    "/connect",
    "/policies",
    ...KIYODEV_POLICIES.map((p) => p.href),
  ].map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const productRoutes = ECOSYSTEM_PRODUCTS.map((p) => ({
    url: `${BASE}/ecosystem/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
