"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolButton from "@/components/tools/ToolButton";

export default function LoremPicsumGallery() {
  const [images, setImages] = useState<number[]>([]);

  const generate = () => setImages(Array.from({ length: 12 }, (_, i) => i + 1));

  return (
    <ToolLayout id="lorem-picsum-gallery">
      <ToolButton onClick={generate}>Load Images</ToolButton>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((id) => (
          <img key={id} src={`https://picsum.photos/seed/${id}/400/300`} alt={`Placeholder ${id}`} className="w-full h-40 object-cover rounded-lg border border-border" loading="lazy" />
        ))}
      </div>
    </ToolLayout>
  );
}
