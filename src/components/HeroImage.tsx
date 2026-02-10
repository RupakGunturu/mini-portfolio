import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      {/*
       * Optimization:
       * 1. Removed explicit width/height to use intrinsic dimensions and prevent distortion.
       * 2. Added sizes prop to download a tiny image on mobile (where it's hidden)
       *    and a properly sized one on desktop.
       * 3. Removed loading="eager" as priority implies it.
       */}
      <Image
        src={logo}
        alt="logo"
        priority
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage