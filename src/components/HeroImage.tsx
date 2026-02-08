import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {
  return (
    <Image
      src={logo}
      alt="logo"
      priority
      // Optimizing for mobile: the image is hidden on screens < 976px (lg breakpoint).
      // Setting sizes to 1px for these screens prevents the browser from downloading
      // the full image, saving bandwidth and improving LCP on mobile.
      sizes="(max-width: 976px) 1px, 50vw"
      height={3000}
      width={3000}
      className="-mt-24 -ml-16"
    />
  )
}
export default HeroImage
