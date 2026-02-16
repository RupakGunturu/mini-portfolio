import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        // Image is hidden on mobile (max-lg:hidden in parent), so we set size to 1px
        // to prevent downloading large images on small screens.
        // On desktop, it takes approximately 50% of the viewport width.
        sizes="(max-width: 976px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage