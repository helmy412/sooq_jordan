import type { MetadataRoute } from "next";

const origin = "https://www.sooqjordan.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy", "/account-deletion"].map((path) => ({
    url: new URL(path, origin).href,
  }));
}
