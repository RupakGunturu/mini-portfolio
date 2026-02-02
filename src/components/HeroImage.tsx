import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {
  return (
    <>
      <Image
        src={logo}
        alt="logo"
        // loading="eager" is redundant with priority
        priority
        // Optimization: Use sizes to avoid downloading large image on mobile (where it is hidden)
        // and to download correct size on desktop (approx 50vw).
        sizes="(max-width: 1023px) 1px, 50vw"
        // Removed hardcoded width/height to let Next.js use intrinsic dimensions from static import
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage
