import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      {/*
        This image is hidden on mobile/tablet (max-lg:hidden).
        We use `sizes` with `1px` for screens < 976px to download the smallest possible variant
        (e.g., 16w) instead of the full image, saving significant bandwidth.
      */}
      <Image
        src={logo}
        alt="logo"
        priority
        sizes="(max-width: 975px) 1px, 50vw"
        height={3000}
        width={3000}
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage