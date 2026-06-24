import { portfolioConfig } from "@/config/portfolio.config";
import ToolPageClient from "./ToolPageClient";

export function generateStaticParams() {
  return portfolioConfig.devTools.map((tool) => ({
    id: tool.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = portfolioConfig.devTools.find((t) => t.id === id);
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: tool.title,
    description: tool.description,
  };
}

export default async function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ToolPageClient id={id} />;
}
