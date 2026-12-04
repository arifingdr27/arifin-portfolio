import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nrarivin.online/sitemap.xml",
    host: "https://nrarivin.online",
  };
}
