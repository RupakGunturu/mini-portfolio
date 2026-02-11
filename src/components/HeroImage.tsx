import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      {/*
        Optimization:
        - Removed explicit width/height to use intrinsic dimensions of the static import.
        - Added sizes prop to prevent downloading the full image on mobile where it is hidden (max-lg:hidden).
        - Removed loading="eager" as priority implies it.
      */}
      <Image
        src={logo}
        alt="logo"
        priority
        sizes="(max-width: 975px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage