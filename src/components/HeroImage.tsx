import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      {/*
        OPTIMIZATION:
        1. Removed explicit width/height (3000px) to use intrinsic dimensions (984x743) and avoid aspect ratio distortion.
        2. Added sizes prop to help browser download the appropriate image size, improving LCP.
      */}
      <Image
        src={logo}
        alt="logo"
        loading="eager"
        priority
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage