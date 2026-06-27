"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const resources = [
  {
    category: "🛠️ Tool",
    title: "Warp — The Terminal for the Modern Developer",
    link: "https://www.warp.dev",
    description:
      "Warp is a blazing-fast terminal built in Rust with IDE-like features — command autocomplete, AI command suggestions, and blocks that let you organize output cleanly. If you're still on the default terminal, try this once and you won't go back.",
    bestFor: "Developers who live in the terminal and want a serious upgrade.",
  },
  {
    category: "📖 Read",
    title: "The Grug Brained Developer",
    link: "https://grugbrain.dev",
    description:
      "A satirical but brutally honest take on software complexity, written as if a cave-person developer is narrating. It champions simplicity over cleverness in code. One of the most shared reads in dev communities this year.",
    bestFor: "Anyone who has ever over-engineered a solution.",
  },
  {
    category: "🎥 Watch",
    title: 'Fireship — "100 seconds of..." Series',
    link: "https://www.youtube.com/@Fireship",
    description:
      "If you haven't discovered Fireship yet, this is your introduction. Every video explains a technology in exactly 100 seconds with sharp visuals and zero filler. Topics range from Rust to Docker to JWT to WebSockets.",
    bestFor: "Beginners who want fast, accurate overviews before diving deep.",
  },
  {
    category: "💻 GitHub Repo",
    title: "public-apis/public-apis",
    link: "https://github.com/public-apis/public-apis",
    description:
      "A massive, organized list of free public APIs — from weather and finance to sports, anime, food, and more. Every repo on this list has authentication type, HTTPS support, and CORS info listed.",
    bestFor: "Students looking for project ideas or needing real data to work with.",
  },
  {
    category: "📚 Free Course",
    title: "The Odin Project",
    link: "https://www.theodinproject.com",
    description:
      "A completely free, open-source full-stack web development curriculum. Not just videos — it makes you actually build things. Covers HTML, CSS, JavaScript, Node.js, and React in a structured, hands-on format.",
    bestFor: "Beginners and self-taught developers who want structure without paying for a bootcamp.",
  },
];

const ResourceDropPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Zap className="h-4 w-4" />
          Resource Drop
        </Badge>
        <Heading>Vol. 1</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            5 handpicked resources every week. No fluff. Just links worth clicking.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          {resources.map((r, i) => (
            <div key={i} className="border border-border rounded-xl bg-card p-6">
              <span className="text-xs font-poppins font-medium text-muted-foreground uppercase tracking-wider">{r.category}</span>
              <h3 className="font-rubik font-bold text-lg text-foreground mt-1 mb-2">{r.title}</h3>
              <a
                href={r.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[hsl(var(--primary-sky))] hover:underline mb-3"
              >
                {r.link.replace("https://", "")}
                <ExternalLink className="w-3 h-3" />
              </a>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">{r.description}</p>
              <p className="text-xs text-muted-foreground/60 font-poppins">
                <strong>Best for:</strong> {r.bestFor}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full border-t border-border pt-6 mt-4">
          <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Format Guide</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-muted-foreground">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Slot</th>
                  <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Category</th>
                  <th className="text-left font-rubik font-semibold text-foreground py-2">What to Include</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4 font-mono text-xs">1</td>
                  <td className="py-2 pr-4">🛠️ Tool</td>
                  <td className="py-2">A dev tool worth trying this week</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4 font-mono text-xs">2</td>
                  <td className="py-2 pr-4">📖 Read</td>
                  <td className="py-2">An article, essay, or thread worth reading</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4 font-mono text-xs">3</td>
                  <td className="py-2 pr-4">🎥 Watch</td>
                  <td className="py-2">A YouTube video, talk, or short course</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4 font-mono text-xs">4</td>
                  <td className="py-2 pr-4">💻 GitHub Repo</td>
                  <td className="py-2">An open-source repo worth starring</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-mono text-xs">5</td>
                  <td className="py-2 pr-4">📚 Free Course or Docs</td>
                  <td className="py-2">A structured learning resource</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceDropPage;
