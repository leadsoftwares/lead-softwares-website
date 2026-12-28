import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes = [
  "",
  "about",
  "services",
  "portfolio",
  "contact",
  "consultation",
  "career",
  "privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}/${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
