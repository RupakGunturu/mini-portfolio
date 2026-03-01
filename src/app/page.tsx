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
        Optimization: Wrapping the ToastHandler in a Suspense boundary
        since it uses the useSearchParams() hook. This prevents the entire
        page from de-opting to client-side rendering (or dynamic rendering)
        and allows it to be statically generated.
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
