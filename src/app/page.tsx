import SocialLinks from "@/components/SocialLinks";
import HeroTexts from "@/components/HeroTexts";
import HeroImage from "@/components/HeroImage";
import GithubBtn from "@/components/animation/GithubBtn";
import DownLoadResumeBtn from "@/components/DownLoadResumeBtn";
import FramerWrapper from "@/components/animation/FramerWrapper";
import ToastHandler from "@/components/ToastHandler";
import { Suspense } from "react";
import SectionDotNav from "@/components/SectionDotNav";
import MobileScrollSnapper from "@/components/MobileScrollSnapper";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";


export default function Home() {
  return (
    <>
      {/* ToastHandler uses useSearchParams which can opt the page into client-side rendering if not suspended.
          Wrapping it in Suspense allows the rest of the page to be statically generated. */}
      <Suspense fallback={null}>
        <ToastHandler />
      </Suspense>

      {/* Fixed right-side section dot navigation */}
      <SectionDotNav />

      {/* Mobile swipe-to-section snapper (no-op on desktop) */}
      <MobileScrollSnapper />

      {/* Parallax scroll sections */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <EducationSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
