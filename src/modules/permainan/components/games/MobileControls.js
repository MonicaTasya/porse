"use client";

import { useState } from "react";
import PropTypes from "prop-types";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function MobileControls({
  onJump,
  onDuck,
  onDuckRelease,
  hasDoubleJump,
  activePowerUps,
}) {
  const [isDucking, setIsDucking] = useState(false);

  const handleDuckStart = () => {
    setIsDucking(true);
    onDuck();
  };

  const handleDuckEnd = () => {
    setIsDucking(false);
    onDuckRelease();
  };

  return (
    <div className="fixed right-6 bottom-3 z-50 flex flex-col gap-4 select-none sm:right-4 sm:bottom-4 md:hidden">
      {/* Jump button with double jump indicator - only show when mic power-up is active */}
      <button
        onTouchStart={onJump}
        onClick={onJump}
        className={`h-20 w-20 select-none sm:h-16 sm:w-16 ${hasDoubleJump && activePowerUps?.mic && activePowerUps.mic.endTime > Date.now() ? "bg-purple-500 hover:bg-purple-600 active:bg-purple-700" : "bg-purple-500 hover:bg-purple-600 active:bg-purple-700"} flex items-center justify-center rounded-full border-2 border-white/30 font-bold text-white shadow-2xl transition-all active:scale-95`}
        style={{
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
          userSelect: "none",
          WebkitUserSelect: "none",
          MozUserSelect: "none",
          msUserSelect: "none",
        }}
      >
        <div className="flex flex-col items-center">
          <FaArrowUp className="text-3xl sm:text-2xl" />
        </div>
      </button>

      {/* Duck button */}
      <button
        onTouchStart={handleDuckStart}
        onTouchEnd={handleDuckEnd}
        onMouseDown={handleDuckStart}
        onMouseUp={handleDuckEnd}
        onMouseLeave={handleDuckEnd}
        className={`h-20 w-20 select-none sm:h-16 sm:w-16 ${
          isDucking ? "scale-95 bg-purple-700" : "bg-purple-500"
        } flex items-center justify-center rounded-full border-2 border-white/30 font-bold text-white shadow-2xl transition-all hover:bg-purple-600 active:scale-95`}
        style={{
          touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
          userSelect: "none",
          WebkitUserSelect: "none",
          MozUserSelect: "none",
          msUserSelect: "none",
        }}
      >
        <div className="flex flex-col items-center">
          <FaArrowDown className="text-3xl sm:text-2xl" />
        </div>
      </button>
    </div>
  );
}

MobileControls.propTypes = {
  onJump: PropTypes.func.isRequired,
  onDuck: PropTypes.func.isRequired,
  onDuckRelease: PropTypes.func.isRequired,
  hasDoubleJump: PropTypes.bool,
  activePowerUps: PropTypes.object,
};
