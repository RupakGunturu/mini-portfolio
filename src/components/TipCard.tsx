"use client";
import { useState } from "react";
import FramerWrapper from "./animation/FramerWrapper";
import { ChevronDown, Lightbulb } from "lucide-react";

interface TipCardProps {
  tip: {
    id: string;
    title: string;
    content: string;
    category: string;
  };
  num: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Coding Tips": "from-blue-400 to-indigo-400",
  "🚀 Productivity": "from-green-400 to-emerald-400",
  "📚 Student Tips": "from-yellow-400 to-amber-400",
  "💼 Career Tips": "from-orange-400 to-red-400",
  "🧠 Learning Hacks": "from-purple-400 to-pink-400",
  "🔥 Git & GitHub": "from-orange-400 to-red-400",
  "🌐 Web Development": "from-cyan-400 to-blue-400",
  "🔒 Cybersecurity": "from-red-400 to-rose-400",
  "🤖 AI Tips": "from-violet-400 to-purple-400",
  "⚡ VS Code Tips": "from-sky-400 to-blue-400",
  "🖥️ Windows/Mac/Linux": "from-teal-400 to-cyan-400",
  "🎯 DSA Tips": "from-amber-400 to-yellow-400",
  "🏗️ System Design": "from-indigo-400 to-violet-400",
  "📱 Mobile Development": "from-rose-400 to-pink-400",
  "🎨 UI/UX": "from-pink-400 to-rose-400",
  "🛠️ Developer Toolbox": "from-gray-400 to-slate-400",
  "💰 Freelancing": "from-emerald-400 to-green-400",
  "🌱 Personal Growth": "from-teal-400 to-emerald-400",
  "🧩 Micro Life Hacks": "from-lime-400 to-green-400",
};

const TipCard: React.FC<TipCardProps> = ({ tip, num }) => {
  const [expanded, setExpanded] = useState(false);
  const gradient = CATEGORY_COLORS[tip.category] || "from-purple-400 to-pink-400";

  return (
    <FramerWrapper y={20} delay={num * 0.02}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="relative w-full text-left overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5 cursor-pointer"
      >
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient}`} />
        <div className="relative z-10 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
                <Lightbulb className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-rubik font-bold text-sm text-foreground">{tip.title}</h3>
                <span className="text-xs text-muted-foreground">{tip.category}</span>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 mt-1 ${expanded ? "rotate-180" : ""}`}
            />
          </div>
          {expanded && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground leading-relaxed font-poppins">{tip.content}</p>
            </div>
          )}
        </div>
      </button>
    </FramerWrapper>
  );
};

export default TipCard;
