import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      {/*
        Optimization:
        - Removed explicit width/height to let Next.js use intrinsic file dimensions.
        - Added sizes prop to fetch correct image size based on viewport.
        - "1px" for mobile because the parent container is hidden on max-lg, saving bandwidth.
      */}
      <Image
        src={logo}
        alt="logo"
        loading="eager"
        priority
        sizes="(max-width: 1024px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage