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
        // Optimization: Eager loaded but hidden on mobile. Use sizes prop with 1px width for the hidden breakpoint to minimize bandwidth usage.
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage