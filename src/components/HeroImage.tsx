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
        // Optimized:
        // - Removed explicit height/width to rely on static import's intrinsic dimensions
        // - Added sizes: 1px for hidden breakpoint (<976px), 50vw for visible breakpoint
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage
