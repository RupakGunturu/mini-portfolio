import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        // Priority ensures this image is preloaded as LCP.
        priority
        // Optimization: Use `sizes` to specify image width based on viewport.
        // On screens <= 976px, the image is hidden (via CSS `max-lg:hidden` in parent),
        // so we request a 1px width to minimize bandwidth.
        // On larger screens, the image occupies approx. 50% of the viewport.
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage