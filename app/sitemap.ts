import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/about",
    "/support",
    ...services.map((service) => service.href),
    "/how-online-support-works",
    "/resources",
    ...getAllArticles()
      .filter((article) => article.reviewStatus === "Published")
      .map((article) => `/resources/${article.slug}`),
    "/contact",
    "/emergency-support",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  return staticPaths.map((path) => ({
    url: new URL(path, siteConfig.siteUrl).toString(),
  }));
}
