"use client";
import { useRef } from "react";
import { ScrollContainerContext } from "@/lib/scroll-context";

export default function MainScrollContainer({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollContainerContext.Provider value={containerRef as unknown as React.RefObject<HTMLElement>}>
      <main
        ref={containerRef}
        className="relative bg-transparent"
        style={{ height: "100vh", overflowY: "auto" }}
      >
        {children}
      </main>
    </ScrollContainerContext.Provider>
  );
}
