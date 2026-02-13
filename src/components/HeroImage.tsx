import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        height={3000}
        width={3000}
        className="-mt-24 -ml-16"
        // This image is hidden on screens < lg (976px).
        // We set sizes to 1px for those screens to minimize bandwidth usage on mobile.
        sizes="(max-width: 976px) 1px, 50vw"
      />
    </>
  )
}
export default HeroImage