"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

const SecretPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-lg">
        <Sparkles className="w-12 h-12 text-[hsl(var(--primary-sky))] mx-auto mb-6 animate-pulse" />
        <h1 className="font-poppins font-bold text-4xl text-foreground mb-4">
          🎉 You Found It!
        </h1>
        <p className="font-poppins text-lg text-muted-foreground mb-6">
          This is the secret page. You're one of the few who made it here.
        </p>
        <div className="p-6 rounded-xl border border-border bg-card mb-6">
          <p className="font-mono text-sm text-[hsl(var(--primary-sky))] mb-2">Here's a secret for you:</p>
          <p className="font-poppins text-foreground text-lg font-medium">
            The best code is the code you never had to write.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--primary-sky))] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Back Home
        </Link>
      </div>
    </div>
  );
};

export default SecretPage;
