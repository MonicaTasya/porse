"use client";

import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";

function Sidebar({ side = "left", className = "" }) {
  const baseClasses = "hidden flex-1 bg-white transition-all duration-300 ease-in-out lg:block";
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const getSidebarContent = () => {
    if (side === "left") {
      return (
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="animate-float">
            <Image
              src={`${basePath}/assets/permainan/band.svg`}
              alt="Band"
              width={240}
              height={240}
              className="opacity-80 transition-opacity duration-300 hover:opacity-100"
            />
          </div>
          <div className="animate-float delay-200">
            <Image
              src={`${basePath}/assets/permainan/basket.svg`}
              alt="Basket"
              width={240}
              height={240}
              className="opacity-80 transition-opacity duration-300 hover:opacity-100"
            />
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="animate-float delay-100">
            <Image
              src={`${basePath}/assets/permainan/karate.svg`}
              alt="Karate"
              width={240}
              height={240}
              className="opacity-80 transition-opacity duration-300 hover:opacity-100"
            />
          </div>
          <div className="animate-float delay-150">
            <Image
              src={`${basePath}/assets/permainan/sinden.svg`}
              alt="Sinden"
              width={240}
              height={240}
              className="opacity-80 transition-opacity duration-300 hover:opacity-100"
            />
          </div>
        </div>
      );
    }
  };

  return (
    <div className={`${baseClasses} ${className}`}>
      <div className="flex h-full w-full items-center justify-center p-4">
        {getSidebarContent()}
      </div>
    </div>
  );
}

Sidebar.propTypes = {
  side: PropTypes.oneOf(["left", "right"]),
  className: PropTypes.string,
};

export default Sidebar;
