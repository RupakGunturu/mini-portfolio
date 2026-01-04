import { cn } from "@/lib/utils";
import {
  Facebook,
  Linkedin,
  Twitter,
  ExternalLink,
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
      name: "Facebook",
      link: socialLinks.facebook,
      icon: <Facebook />,
    },
    {
      name: "Twitter",
      link: socialLinks.twitter,
      icon: <Twitter />,
    },
    {
      name: "Linkedin",
      link: socialLinks.linkedin,
      icon: <Linkedin />,
    },
    {
      name: "External",
      link: socialLinks.external,
      icon: <ExternalLink />,
    },
    {
      name: "Github",
      link: socialLinks.github,
      icon: <Github />,
    },
  ];
  return (
    <>
      {links
        .filter((itm) => itm.link)
        .map((itm, indx) => {
          const timing = 0.55 + indx * 0.125;

          return (
            <FramerWrapper key={indx} delay={timing} y={50}>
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
