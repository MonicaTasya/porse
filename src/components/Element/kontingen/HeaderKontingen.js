import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { H1K } from "@/components/Element/Typography";
import { cn } from "@/utils/helpers/cn";

const HeaderKontingen = ({ kontingen }) => {
  return (
    <div className="relative mb-6">
      <div className="shadow-offset-blue bg-neutral-100 px-6 py-8 text-neutral-950">
        <div className="max-w-6xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <H1K className="text-3xl md:text-4xl lg:text-5xl">{kontingen.title}</H1K>
              <p className="font-geologica-light mt-3 max-w-[45vw] text-sm leading-relaxed sm:max-w-3xl md:text-base">
                {kontingen.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right-side card image */}
      <div className="z-20">
        <div
          className={cn(
            "absolute right-[1.5rem] w-[5.5rem] sm:w-[6rem] md:w-[7rem]",
            kontingen.position,
          )}
        ></div>
      </div>
    </div>
  );
};

HeaderKontingen.propTypes = {
  kontingen: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string,
    position: PropTypes.string,
  }).isRequired,
};

export default HeaderKontingen;
