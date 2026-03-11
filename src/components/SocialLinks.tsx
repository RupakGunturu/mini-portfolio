import { cn } from "@/lib/utils";
import {
  Linkedin,
  Github,
} from "lucide-react";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";

const SocialLinks = () => {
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
  return (
    <>
      {links.reduce((acc: React.ReactNode[], itm) => {
        if (itm.link) {
          const indx = acc.length;
          const timing = 0.55 + indx * 0.125;

          acc.push(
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
        }
        return acc;
      }, [])}
    </>
  );
};

export default SocialLinks;
