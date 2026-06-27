"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Rocket, ArrowLeft, Lightbulb } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const ideas = [
  { emoji: "🌤️", title: "Weather CLI Tool", desc: "Build a command-line weather app that shows the forecast for any city. Use OpenWeatherMap API and format output with chalk/colorette." },
  { emoji: "📝", title: "Markdown Blog Engine", desc: "Build a blog that reads .md files and renders them as pages. No database. Uses gray-matter for frontmatter and a markdown parser." },
  { emoji: "📊", title: "GitHub Stats Dashboard", desc: "Visualize your GitHub activity — commits, repos, languages. Use the GitHub API + Chart.js or Recharts." },
  { emoji: "🎮", title: "Pokémon Type Chart", desc: "An interactive Pokémon type effectiveness chart. Shows which types are strong/weak against others. Data from PokéAPI." },
  { emoji: "📅", title: "Habit Tracker PWA", desc: "A progressive web app to track daily habits. Works offline, stores data in IndexedDB, syncs when online." },
  { emoji: "🔗", title: "URL Shortener", desc: "Your own bit.ly. Takes a long URL, returns a short code, redirects on access. Store mappings in a SQLite DB." },
];

const SideProjectPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Rocket className="h-4 w-4" />
          Side Project
        </Badge>
        <Heading>6 Project Ideas You Can Build This Weekend</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Small scope. Real skills. Portfolio-ready.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          {ideas.map((idea) => (
            <section key={idea.title} className="border border-border rounded-xl bg-card p-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">{idea.emoji}</span>
                <div>
                  <h2 className="text-lg font-rubik font-bold text-foreground mb-2">{idea.title}</h2>
                  <p className="text-sm text-muted-foreground">{idea.desc}</p>
                </div>
              </div>
            </section>
          ))}

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">How to Finish a Side Project</h2>
            <div className="space-y-3">
              {[
                { title: "Ship it ugly", desc: "Your first version will be ugly. That is fine. You can polish later. You cannot polish an empty repo." },
                { title: "Scope it ruthlessly", desc: "A weather CLI that shows one city is better than a weather app with forecasts, maps, and alerts that never launches." },
                { title: "Use what you know", desc: "A side project is not the place to learn Rust, Kubernetes, and GraphQL at the same time. Use your strongest stack." },
                { title: "Finish means deployed", desc: "Deploy on day one. A project that no one can see does not exist. Vercel, Netlify, or Render — pick one and ship." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm font-rubik font-semibold text-foreground">{title}</h3>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Stack Recommendation</h2>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p><strong>Frontend:</strong> Next.js or Vite + React</p>
              <p><strong>Styling:</strong> Tailwind CSS</p>
              <p><strong>Data:</strong> SQLite (via better-sqlite3) or a JSON file</p>
              <p><strong>Deploy:</strong> Vercel (frontend) + Railway/Render (backend)</p>
              <p className="mt-2 text-xs text-muted-foreground/60">This stack will carry you from prototype to production in a weekend.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SideProjectPage;
