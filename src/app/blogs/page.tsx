"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import BlogCard from "@/components/BlogCard";
import { portfolioConfig } from "@/config/portfolio.config";
import { useState } from "react";

const BlogsPage = () => {
  const blogs = portfolioConfig.blogs;
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(blogs.flatMap((b) => b.tags)));
  const filtered = activeTag ? blogs.filter((b) => b.tags.includes(activeTag)) : blogs;

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <BookOpen className="h-4 w-4" />
          Blogs & Articles
        </Badge>
        <div className="flex flex-col gap-4">
          <Heading>Blogs & Articles.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Technical writing, tutorials, and insights on web development.
            </p>
          </FramerWrapper>
        </div>

        <FramerWrapper y={0} delay={0.1}>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveTag(null)}
              className={`font-poppins text-xs px-3 py-1.5 rounded-full border transition-all ${
                activeTag === null
                  ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                  : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50"
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`font-poppins text-xs px-3 py-1.5 rounded-full border transition-all ${
                  activeTag === tag
                    ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                    : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </FramerWrapper>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {filtered.map((blog, i) => (
            <BlogCard key={blog.id} blog={blog} num={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
