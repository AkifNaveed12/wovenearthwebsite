import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";

const base = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base,                   lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/new-arrivals`, lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/collections`,  lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${base}/collections/kurtis`,           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/collections/two-piece-suits`,  lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/collections/three-piece`,      lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/collections/embroidered-suits`,lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/collections/printed-suits`,    lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/cart`,         lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/checkout`,     lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}${p.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
