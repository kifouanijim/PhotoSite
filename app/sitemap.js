import { services } from "@/app/data/services";

export default function sitemap() {
  const baseUrl = "https://photo-pro.com";

  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const galleryRoutes = services.map((service) => ({
    url: `${baseUrl}/galerie/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...galleryRoutes];
}
