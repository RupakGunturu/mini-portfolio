import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import ProjectCards from "@/components/ProjectsCard";
import { Badge } from "@/components/ui/badge";
import { Layers } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const projectsPage = () => {
  return (
    // PROJECT PAGE
    <div className="h-dvh flex flex-col px-40 pt-14 pb-4 max-md:p-4 max-sm:pt-20 overflow-y-auto">
    <div className="w-full relative flex flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1 ">
        <Layers className="h-4 w-4" />
        Projects
      </Badge>
      <div className="flex flex-col gap-3 mb-4">
        <Heading>My Projects</Heading>
        <FramerWrapper y={0} x={200}>
          <p className=" font-poppins text-lg w-full text-primary max-sm:text-base">
            I build modern, high-quality web projects focused on performance, clean design, and real-world problem solving. This portfolio showcases my best development work, including creative applications, technical solutions, and scalable web projects. Each project reflects my experience, continuous learning, and passion for building impactful digital products.
          </p>
        </FramerWrapper>
      </div>

      <div className=" w-full flex flex-row flex-wrap gap-6 max-lg:flex-col max-lg:gap-5">
        {portfolioConfig.projects.map((val, indx) => {
          return <ProjectCards key={indx} value={val} num={indx} />;
        })}
      </div>
    </div>
    </div>
  );
};

export default projectsPage;
