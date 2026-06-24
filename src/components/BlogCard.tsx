import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";
import { ArrowUpRight, Clock } from "lucide-react";

interface BlogCardProps {
  blog: {
    id: string;
    title: string;
    description: string;
    tags: string[];
    link: string;
    readTime: string;
    date: string;
  };
  num: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, num }) => {
  return (
    <FramerWrapper y={20} delay={num * 0.1}>
      <Link href={blog.link} target="_blank" rel="noopener noreferrer" className="block group">
        <div className="relative w-full h-full overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
          <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="absolute top-6 right-6 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
            <ArrowUpRight className="w-4 h-4" />
          </span>
          <div className="relative z-10 h-full flex flex-col p-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <span>{blog.date}</span>
              <span className="text-border">|</span>
              <Clock className="w-3 h-3" />
              <span>{blog.readTime}</span>
            </div>
            <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-2 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
              {blog.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
              {blog.description}
            </p>
            <div className="flex gap-2 flex-wrap">
              {blog.tags.map((tag) => (
                <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </FramerWrapper>
  );
};

export default BlogCard;
