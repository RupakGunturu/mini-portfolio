import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        loading="eager"
        priority
        // Removed explicit width/height to let next/image use intrinsic size (984x743)
        // This ensures correct aspect ratio and prevents CLS.
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage
