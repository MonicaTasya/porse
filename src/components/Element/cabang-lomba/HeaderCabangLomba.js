import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { H1K } from "@/components/Element/Typography";
import { cn } from "@/utils/helpers/cn";

const HeaderCabangLomba = ({ cabangLomba }) => {
  return (
    <div className="relative mb-6">
      <div className="bg-light-blue-900 shadow-offset-blue px-6 py-8 text-white">
        <div className="max-w-6xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <H1K className="text-3xl md:text-4xl lg:text-5xl">{cabangLomba.title}</H1K>
              <p className="font-geologica-light mt-3 max-w-full text-sm leading-relaxed md:text-base lg:max-w-[40rem] xl:max-w-3xl">
                {cabangLomba.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right-side card image */}
      <div className="pointer-events-none z-20">
        <div
          className={cn("absolute right-[1rem] hidden w-[12rem] lg:block", cabangLomba.position)}
        >
          <Image
            src="/2025/porsenigama/assets/cabang-lomba/card/placeholder-card.webp"
            alt="card placeholder"
            width={260}
            height={240}
            className="block h-full w-full"
            priority
          />

          <div className="absolute top-[0.8rem] right-[0.5rem] w-[5rem] md:w-[9rem] lg:w-[11rem]">
            <Image
              src={cabangLomba.image}
              alt={`${cabangLomba.title} image`}
              width={180}
              height={200}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

HeaderCabangLomba.propTypes = {
  cabangLomba: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string,
    position: PropTypes.string,
  }).isRequired,
};

export default HeaderCabangLomba;
