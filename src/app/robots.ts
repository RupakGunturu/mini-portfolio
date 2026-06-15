import { portfolioConfig } from "@/config/portfolio.config";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${portfolioConfig.seo.url}/sitemap.xml`,
  };
}
