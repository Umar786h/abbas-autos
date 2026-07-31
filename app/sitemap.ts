import type { MetadataRoute } from "next";
import { vehicles } from "@/data/vehicles";
import { BUSINESS } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/inventory",
    "/finance",
    "/sell-your-car",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${BUSINESS.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const vehicleRoutes = vehicles.map((v) => ({
    url: `${BUSINESS.url}/inventory/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...routes, ...vehicleRoutes];
}
