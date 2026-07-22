"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Sun, Moon, PackagePlus, GraduationCap } from "lucide-react";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { useTheme } from "@/lib/theme";
import MoreCard from "@/components/more/MoreCard";

const morePage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Badge variant="secondary" className="gap-1.5 py-1">
          <PackagePlus className="h-4 w-4" />
          More
        </Badge>
        <div className="flex flex-col gap-6">
          <Heading>Discover & Explore.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Content, tools, and hidden surprises built into this portfolio.
            </p>
          </FramerWrapper>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 mt-4">
          <FramerWrapper y={20} delay={0.1}>
            <MoreCard
              icon={GraduationCap}
              title="Learn"
              description="Courses, tutorials, and learning resources."
              href="https://learn.rupakgunturu.online"
              gradient="from-cyan-400 to-blue-400"
              size="md"
            />
          </FramerWrapper>
          <FramerWrapper y={20} delay={0.15}>
            <MoreCard
              icon={Sun}
              title={theme === "dark" ? "Dark Mode" : "Light Mode"}
              description="Click to switch theme"
              gradient="from-yellow-400 to-orange-400"
              size="md"
              asButton
              onButtonClick={toggleTheme}
              buttonIcon={theme === "dark" ? Moon : Sun}
            />
          </FramerWrapper>
        </div>
      </div>
    </div>
  );
};

export default morePage;
