import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {

  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        // hidden on mobile (max-lg), so we load a tiny image.
        sizes="(max-width: 975px) 1px, 50vw"
        className="-mt-24 -ml-16"
      />
    </>
  )
}
export default HeroImage
