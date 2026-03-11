import logo from "../../public/portfolioLogo.png";
import Image from "next/image"

const HeroImage = () => {



  return (
    <>
      <Image
        src={logo}
        alt="logo"
        priority
        className="mt-4 -ml-16 max-w-[480px] max-lg:mt-0 max-lg:ml-0 max-lg:max-w-[260px]"
        sizes="(max-width: 975px) 260px, 50vw"
      />
    </>
  )
}
export default HeroImage