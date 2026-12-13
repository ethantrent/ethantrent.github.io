import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { projects } from "@/data/projects";
import { writingPosts } from "@/data/writing";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about/",
    "/projects/",
    "/notes/",
    "/work/",
    "/now/",
    "/lab/",
    "/life/",
    "/resume/",
    "/skills/",
    "/contact/",
    ...projects.map((p) => p.href),
    ...writingPosts.map((p) => `/notes/${p.slug}/`),
  ];
  return routes.map((path) => ({ url: siteUrl + path }));
}
