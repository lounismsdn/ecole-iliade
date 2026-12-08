import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/fr/admission/recu", "/ar/admission/recu"] }],
    sitemap: "https://ecoleiliade.com/sitemap.xml",
  };
}
