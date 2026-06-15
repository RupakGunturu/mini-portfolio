import { portfolioConfig } from "@/config/portfolio.config";

export default async function sitemap() {
  const baseUrl = portfolioConfig.seo.url;

  const routes = [
    { url: "/", priority: 1.0, changeFreq: "monthly" as const },
    { url: "/about", priority: 0.6, changeFreq: "monthly" as const },
    { url: "/projects", priority: 0.8, changeFreq: "monthly" as const },
    { url: "/skills", priority: 0.7, changeFreq: "monthly" as const },
    { url: "/education", priority: 0.6, changeFreq: "yearly" as const },
    { url: "/contact", priority: 0.5, changeFreq: "yearly" as const },
    { url: "/more", priority: 0.4, changeFreq: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));
}
