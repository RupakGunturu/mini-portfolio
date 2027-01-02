import { cn } from "@/lib/utils";
import {
  Linkedin,
  Github,
} from "lucide-react";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";

// Optimization: Hoisted static array outside the component to prevent
// unnecessary allocations and garbage collection overhead on every render.
const socialLinks = portfolioConfig.socialLinks as any;
const links = [
  {
    name: "Linkedin",
    link: socialLinks.linkedin,
    icon: <Linkedin />,
  },
  {
    name: "Github",
    link: socialLinks.github,
    icon: <Github />,
  },
];

const SocialLinks = () => {
  return (
    <>
      {links
        .filter((itm) => itm.link)
        .map((itm, indx) => {
          const timing = 0.55 + indx * 0.125;

          return (
            <FramerWrapper key={itm.name} delay={timing} y={50}>
              <Link
                target="blank"
                href={itm.link as string}
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" })
                )}
              >
                {itm.icon}
              </Link>
            </FramerWrapper>
          );
        })}
    </>
  );
};

export default SocialLinks;
