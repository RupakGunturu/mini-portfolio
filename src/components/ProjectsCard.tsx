import { cn } from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import FramerWrapper from "./animation/FramerWrapper";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  value: {
    title: string;
    description: string;
    tags: string[];
    link: string;
  };
  num: number;
}

// Optimized: Extracted tag styles to a static object to prevent object creation on every render
const TAG_STYLES: Record<string, string> = {
  'Next.js': 'bg-slate-100 text-slate-700 border-slate-200',
  'Nextjs': 'bg-slate-100 text-slate-700 border-slate-200',
  'AI': 'bg-purple-50 text-purple-700 border-purple-200',
  'Freelancing': 'bg-amber-50 text-amber-700 border-amber-200',
  'Shadcn UI': 'bg-blue-50 text-blue-700 border-blue-200',
  'Shadcn Ui': 'bg-blue-50 text-blue-700 border-blue-200',
  'Shadcnui': 'bg-blue-50 text-blue-700 border-blue-200',
  'Tailwind CSS': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'Typescript': 'bg-rose-50 text-rose-700 border-rose-200',
  'MySQL': 'bg-orange-50 text-orange-700 border-orange-200',
  'Zustand': 'bg-violet-50 text-violet-700 border-violet-200',
  'Supabase': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Npx': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Library': 'bg-pink-50 text-pink-700 border-pink-200',
  'Zod': 'bg-teal-50 text-teal-700 border-teal-200',
  'React Hook Form': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  'Redis': 'bg-red-50 text-red-700 border-red-200',
  'Authjs': 'bg-green-50 text-green-700 border-green-200',
  'Reactjs': 'bg-blue-50 text-blue-700 border-blue-200',
  'React': 'bg-blue-50 text-blue-700 border-blue-200',
  'Mongodb': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'MongoDB': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Javascript': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  'Tailwindcss': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'jsPDF': 'bg-gray-50 text-gray-700 border-gray-200',
  'html2canvas': 'bg-gray-50 text-gray-700 border-gray-200'
};

const ProjectCards: React.FC<ProjectCardProps> = ({ value, num }) => {
  return (
    <FramerWrapper
      className="max-w-[32%] max-lg:max-w-full"
      y={0}
      scale={0.8}
      delay={num / 4}
      duration={0.15}
    >
      <div className="group relative w-full h-full bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out flex flex-col overflow-hidden">
        {/* Subtle top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Card Header */}
        <div className="px-6 pt-6 pb-3">
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors duration-200">
            {value.title}
          </h3>
        </div>

        {/* Card Content */}
        <div className="px-6 flex-grow flex flex-col gap-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            {value.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {value.tags.map((tag: string, index: number) => {
              const tagStyles = TAG_STYLES[tag] || 'bg-gray-50 text-gray-700 border-gray-200';

              return (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 hover:scale-105 ${tagStyles}`}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-6 pb-6 pt-4">
          <Link
            href={value.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all duration-200 hover:gap-2 group/btn"
          >
            Visit Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </FramerWrapper>
  );
};

export default ProjectCards;
