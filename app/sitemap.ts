import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const routes = [
    ["/", "monthly", 1],
    ["/about/", "monthly", 0.8],
    ["/projects/", "monthly", 0.9],
    ["/projects/xianyu/", "monthly", 0.8],
    ["/projects/shenzhou/", "monthly", 0.8],
    ["/projects/campus/", "monthly", 0.7],
    ["/reading/", "monthly", 0.7],
    ["/life/", "monthly", 0.7],
    ["/journal/", "monthly", 0.8],
    ["/privacy/", "yearly", 0.3],
  ] as const;
  return routes.map(([path, changeFrequency, priority]) => ({ url: `${base}${path}`, changeFrequency, priority }));
}