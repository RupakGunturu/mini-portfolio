"use client";
import { useState, useCallback, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Shuffle, Copy, Check, Terminal } from "lucide-react";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";
import { toast } from "react-toastify";

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const RandomPage = () => {
  const { techStacks, features, domains } = portfolioConfig.randomProjectData;
  const [idea, setIdea] = useState({ tech: "", feature: "", domain: "" });
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const generate = useCallback(() => {
    const tech = pickRandom(techStacks);
    const feature = pickRandom(features);
    const domain = pickRandom(domains);
    setIdea({ tech, feature, domain });
    setCopied(false);

    const full = `Build a ${feature} for ${domain} using ${tech}`;
    setTyped("");
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 30);
  }, [techStacks, features, domains]);

  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = () => {
    const text = `Build a ${idea.feature} for ${idea.domain} using ${idea.tech}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Terminal className="h-4 w-4" />
          Random
        </Badge>

        <FramerWrapper y={0} x={-100}>
          <h1 className="font-poppins text-primary font-bold text-4xl name_underline max-sm:text-2xl mb-6">
            Project Idea Generator.
          </h1>
        </FramerWrapper>

        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Stuck on what to build? Get a random project idea.
          </p>
        </FramerWrapper>

        <FramerWrapper y={20} delay={0.15} className="w-full">
          <div className="relative w-full overflow-hidden border border-border rounded-xl bg-card">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400" />

            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="font-mono text-xs text-muted-foreground ml-2">~/random</span>
            </div>

            {/* Terminal body */}
            <div className="p-6 md:p-8 space-y-6">
              {/* Command line */}
              <div className="font-mono text-sm">
                <span className="text-green-500">$</span>
                <span className="text-muted-foreground ml-2">random --project-idea</span>
              </div>

              {/* Generated idea */}
              <div className="min-h-[80px] flex items-center">
                <p className="font-mono text-lg md:text-xl text-foreground leading-relaxed">
                  <span className="text-green-500">{">"}</span>{" "}
                  {typed}
                  {isTyping && <span className="animate-pulse text-green-500">|</span>}
                </p>
              </div>

              {/* Tags */}
              {idea.tech && (
                <FramerWrapper y={10} delay={0}>
                  <div className="flex gap-2 flex-wrap">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase border border-green-500/30 bg-green-500/5 px-3 py-1 rounded-full text-green-500">
                      {idea.tech}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase border border-blue-500/30 bg-blue-500/5 px-3 py-1 rounded-full text-blue-500">
                      {idea.feature}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase border border-purple-500/30 bg-purple-500/5 px-3 py-1 rounded-full text-purple-500">
                      {idea.domain}
                    </span>
                  </div>
                </FramerWrapper>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={generate}
                  disabled={isTyping}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-500/10 text-green-500 border border-green-500/30 rounded-lg font-mono text-sm hover:bg-green-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Shuffle className="w-4 h-4" />
                  Generate
                </button>
                <button
                  onClick={handleCopy}
                  disabled={!idea.tech || isTyping}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-secondary text-muted-foreground border border-border rounded-lg font-mono text-sm hover:bg-secondary/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </FramerWrapper>

        <FramerWrapper y={20} delay={0.3} className="w-full">
          <p className="font-mono text-xs text-muted-foreground text-center mt-4">
            Tip: Keep hitting Generate until something sparks your interest.
          </p>
        </FramerWrapper>
      </div>
    </div>
  );
};

export default RandomPage;
