import { Circle, Globe2, Languages } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const Aboutfooter = () => {
  const items = [
    {
      name: "Language",
      answer: portfolioConfig.about.personalInfo?.language,
      icon: <Languages className="h-6 w-6" />,
    },
    {
      name: "Nationality",
      answer: portfolioConfig.about.personalInfo?.nationality,
      icon: <Globe2 className="h-5 w-5" />,
    },
  ].filter(item => item.answer);

  return (
    <>
      {items.map((val, indx) => {
        return (
          <div className="p-1 w-fit relative pr-12" key={indx}>
            <h1 className="gap-2 text-xl font-poppins text-primary font-semibold relative flex icon_underline max-sm:text-lg">
              {val.icon}
              {val.name}
            </h1>
            <div className="flex gap-2 justify-center items-center flex-row text-base text-primary pt-2 max-lg:justify-start">
              <Circle className="h-2.5 w-2.5" /> {val.answer}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Aboutfooter;
