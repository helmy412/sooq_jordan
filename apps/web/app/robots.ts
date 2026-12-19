import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/auth", "/messages", "/ads/new", "/api/"],
    },
    sitemap: "https://www.sooqjordan.com/sitemap.xml",
  };
}
