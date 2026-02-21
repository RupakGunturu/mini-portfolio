import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        className="-mt-24 -ml-16"
        // This image is hidden on screens < lg (976px).
        // We set sizes to 1px for those screens to minimize bandwidth usage on mobile.
        sizes="(max-width: 975px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage