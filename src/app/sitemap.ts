import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { schemesData } from "@/data/schemes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/government-funding",
    "/startup-funding",
    "/msme-advisory",
    "/project-report-dpr",
    "/registration-compliance",
    "/our-process",
    "/success-stories",
    "/resources",
    "/contact",
    "/schemes",
    "/privacy-policy",
    "/terms-conditions",
    "/refund-policy",
  ];

  const mainEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/contact" ? 0.9 : 0.8,
  }));

  const schemeEntries: MetadataRoute.Sitemap = schemesData.map((scheme) => ({
    url: `${siteConfig.url}/schemes/${scheme.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...mainEntries, ...schemeEntries];
}
