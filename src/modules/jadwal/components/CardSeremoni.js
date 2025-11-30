import React from "react";
import PropTypes from "prop-types";
import { Calendar, MapPin } from "lucide-react";
import { H6K, H7K, H7G, B1G, B3G } from "@/components/Element/Typography";

const CardSeremoni = ({ seremonies = [] }) => {
  const defaultSeremonies = [
    {
      title: "Upacara Pembukaan",
      date: "Sabtu, 18 Oktober 2025",
      location: "Gor Pancasila",
    },
  ];

  const ceremoniesToShow = seremonies.length > 0 ? seremonies : defaultSeremonies;

  return (
    <div className="-mt-[2vw] bg-transparent py-[2vw] md:pt-[2vw] md:pl-[2vw]">
      <H6K className="text-neutral-1000 mb-[3vw] lg:mb-[1vw] xl:text-2xl">SEREMONI</H6K>

      {ceremoniesToShow.map((ceremony, index) => (
        <div
          key={index}
          className="shadow-offset-purple -mr-24 mb-4 h-fit w-full bg-purple-900 p-4 pr-2 text-white lg:mb-6 lg:p-6"
        >
          <div className="font-geologica-regular mb-2 text-[16px] leading-[24px] lg:text-[20px]">
            {ceremony.title}
          </div>
          <hr className="my-2 lg:my-4" />
          <div className="mb-2 flex items-center justify-start gap-2 lg:mb-4">
            <Calendar className="h-[3vw] w-[3vw] lg:h-[1vw] lg:w-[1vw]" />
            <span className="font-geologica-regular text-[12px] leading-[18px] lg:text-[14px]">
              {ceremony.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-[3vw] w-[3vw] lg:h-[1vw] lg:w-[1vw]" />
            <span className="font-geologica-regular text-[12px] leading-[18px] lg:text-[14px]">
              {ceremony.location}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

CardSeremoni.propTypes = {
  seremonies: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
    }),
  ),
};

export default CardSeremoni;
