"use client";

interface ToolLayoutProps {
  id: string;
  children: React.ReactNode;
}

export default function ToolLayout({ id, children }: ToolLayoutProps) {
  return (
    <div className="flex flex-col gap-5">
      {children}
    </div>
  );
}
