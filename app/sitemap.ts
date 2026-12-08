import type { MetadataRoute } from "next";
import { getFormations } from "@/lib/cms";

const BASE = "https://ecoleiliade.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["", "/formations", "/admission", "/ecole", "/actualites", "/contact", ...(await getFormations()).map((f) => `/formations/${f.slug}`)];
  return paths.flatMap((p) =>
    (["fr", "ar"] as const).map((lang) => ({
      url: `${BASE}/${lang}${p}`,
      changeFrequency: p.startsWith("/formations/") ? ("monthly" as const) : ("weekly" as const),
      priority: p === "" ? 1 : p === "/formations" || p === "/admission" ? 0.9 : 0.7,
      alternates: { languages: { fr: `${BASE}/fr${p}`, ar: `${BASE}/ar${p}` } },
    })),
  );
}
