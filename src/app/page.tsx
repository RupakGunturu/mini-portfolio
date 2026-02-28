import SocialLinks from "@/components/SocialLinks";
import HeroTexts from "@/components/HeroTexts";
import HeroImage from "@/components/HeroImage";
import GithubBtn from "@/components/animation/GithubBtn";
import DownLoadResumeBtn from "@/components/DownLoadResumeBtn";
import FramerWrapper from "@/components/animation/FramerWrapper";
import ToastHandler from "@/components/ToastHandler";
import { Suspense } from "react";


export default function Home() {
  return (
    <>
      {/*
        Wrapped ToastHandler in Suspense to prevent the entire page from
        de-opting to dynamic rendering. Because ToastHandler uses useSearchParams,
        Next.js would otherwise render the whole page dynamically on every request.
        By isolating it in a Suspense boundary, this page remains statically cacheable,
        significantly improving Time to First Byte (TTFB) and overall load performance.
      */}
      <Suspense fallback={null}>
        <ToastHandler />
      </Suspense>
      {/* LEFT SIDE  */}
      <FramerWrapper
        className=" h-full w-auto flex flex-col justify-start gap-4"
        y={0}
        x={-100}
      >
        <HeroTexts />
        <div className="h-fit w-full p-4 flex gap-4">
          <SocialLinks />
        </div>
        {/* <DownLoadResumeBtn /> */}
      </FramerWrapper>
      {/* RIGHT SIDE image  */}
      <FramerWrapper
        className="h-full w-[47%] relative block   max-lg:hidden"
        y={0}
        x={100}
      >
        {/* IMAGE  */}
        <HeroImage />
      </FramerWrapper>

      {/* GITHUB BUTTON  */}
      {/* <GithubBtn /> */}
    </>
  );
}
