import type { MetadataRoute } from "next";
import { ALL_PAGES, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.map((p) => ({ url: `${SITE_URL}${p}` }));
}
