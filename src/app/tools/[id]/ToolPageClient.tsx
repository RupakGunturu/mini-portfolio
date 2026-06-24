"use client";
import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import { notFound } from "next/navigation";
import { getToolComponent } from "@/components/tools/registry";
import { Suspense, useEffect } from "react";
import FavoriteButton from "@/components/features/FavoriteButton";
import ShareButton from "@/components/features/ShareButton";
import ToolRecommendations from "@/components/features/ToolRecommendations";
import { useRecentlyUsed } from "@/hooks/useRecentlyUsed";

function ToolFallback() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin w-8 h-8 border-2 border-[hsl(var(--primary-sky))] border-t-transparent rounded-full" />
    </div>
  );
}

export default function ToolPageClient({ id }: { id: string }) {
  const tool = portfolioConfig.devTools.find((t) => t.id === id);
  const { track } = useRecentlyUsed();

  useEffect(() => {
    if (tool) track(tool.id, "tool");
  }, [tool, track]);

  if (!tool) notFound();

  const ToolComponent = getToolComponent(id);

  return (
    <div className="min-h-dvh flex flex-col overflow-hidden">
      <Link href="/tools" className="fixed top-4 left-4 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-poppins text-muted-foreground bg-card/80 backdrop-blur-sm border border-border rounded-full hover:text-[hsl(var(--primary-sky))] hover:border-[hsl(var(--primary-sky))]/30 transition-all">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back
      </Link>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-1">
        <FavoriteButton id={tool.id} type="tool" size="md" />
        <ShareButton url={tool.link} title={tool.title} size="md" />
      </div>
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        {ToolComponent ? (
          <div className="w-full max-w-5xl">
            <Suspense fallback={<ToolFallback />}>
              <ToolComponent />
            </Suspense>
            <ToolRecommendations currentId={tool.id} currentCategory={tool.category} />
          </div>
        ) : (
          <div className="w-full max-w-2xl text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-orange-400/20 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-yellow-500" />
            </div>
            <h2 className="font-rubik font-bold text-xl text-foreground mb-2">Coming Soon</h2>
            <p className="font-poppins text-sm text-muted-foreground mb-6">This tool is under construction.</p>
            <Link href="/tools" className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--primary-sky))] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
              Browse More Tools
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
