import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        // hidden on mobile (max-lg:hidden in parent), so use 1px width for mobile
        sizes="(max-width: 975px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage