"use client";

import Image from "next/image";
import PropTypes from "prop-types";

export default function PowerUps({ powerUps }) {
  const getPowerUpImage = (type) => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    switch (type) {
      case "arrow":
        return `${basePath}/assets/permainan/collectibles/panah.webp`;
      case "brush":
        return `${basePath}/assets/permainan/collectibles/brush.webp`;
      case "mic":
        return `${basePath}/assets/permainan/collectibles/mic.webp`;
      case "racket":
        return `${basePath}/assets/permainan/collectibles/racket.webp`;
      default:
        return null;
    }
  };

  const getResponsiveSize = () => {
    return {
      container: "w-14 h-14 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18",
      image: "56", // Base size for mobile (increased from 48), will be scaled by container classes
    };
  };

  // Get power-up specific glow effects
  const getPowerUpGlowEffect = (type) => {
    switch (type) {
      case "arrow":
        return "shadow-xl shadow-red-500/60 animate-pulse";
      case "brush":
        return "shadow-xl shadow-purple-500/60 animate-pulse";
      case "mic":
        return "shadow-xl shadow-blue-500/60 animate-pulse";
      case "racket":
        return "shadow-xl shadow-green-500/60 animate-pulse";
      default:
        return "shadow-xl shadow-yellow-500/60 animate-pulse";
    }
  };

  const getPowerUpIcon = (type) => {
    switch (type) {
      case "arrow":
        return "🏹"; // Destroy obstacles
      case "brush":
        return "🖌️"; // Magnet for torches
      case "mic":
        return "🎤"; // Higher jump
      case "racket":
        return "🏓"; // Double torch collection
      default:
        return null;
    }
  };

  const getPowerUpColor = (type) => {
    switch (type) {
      case "arrow":
        return "bg-red-500 border-red-700";
      case "brush":
        return "bg-purple-500 border-purple-700";
      case "mic":
        return "bg-blue-500 border-blue-700";
      case "racket":
        return "bg-green-500 border-green-700";
      default:
        return "bg-yellow-500 border-yellow-700";
    }
  };

  return (
    <>
      {powerUps.map((powerUp) => {
        const { container, image } = getResponsiveSize();

        return (
          <div
            key={powerUp.id}
            className="absolute z-10 flex items-center justify-center"
            style={{
              left: `${powerUp.x}px`,
              top: `${powerUp.y}px`,
            }}
          >
            {/* Hitbox Visual - bg-blue-500 (bigger) */}
            {/* <div
              className="absolute z-0 border-2 border-blue-500 bg-blue-500/30"
              style={{
                width: "65px",
                height: "65px",
                transform: "translate(-50%, -50%)",
                left: "50%",
                top: "50%",
              }}
            /> */}

            {/* PowerUp Container with responsive sizing */}
            <div className={`relative ${container} flex items-center justify-center`}>
              {/* Background glow effect */}
              <div
                className={`absolute inset-0 rounded-full ${getPowerUpGlowEffect(powerUp.type)} scale-125`}
              />

              {/* Extra powerful glow for power-ups */}
              <div className="absolute inset-0 scale-150 animate-ping rounded-full bg-white/40 blur-md" />

              {getPowerUpImage(powerUp.type) ? (
                <div className="relative z-10">
                  <Image
                    src={getPowerUpImage(powerUp.type)}
                    alt={`Power-up ${powerUp.type}`}
                    width={parseInt(image)}
                    height={parseInt(image)}
                    className={`${container} animate-pulse object-contain drop-shadow-2xl transition-transform hover:scale-110`}
                    unoptimized
                  />
                </div>
              ) : (
                <div
                  className={`${container} ${getPowerUpColor(powerUp.type)} relative z-10 flex animate-pulse flex-col items-center justify-center overflow-hidden rounded-lg border-2 font-bold text-white`}
                >
                  <div className="text-lg">{getPowerUpIcon(powerUp.type)}</div>
                </div>
              )}

              {/* Magical sparkle effects for power-ups */}
              <div className="absolute inset-0 animate-pulse">
                <div className="absolute top-0 right-2 h-1.5 w-1.5 animate-bounce rounded-full bg-white delay-100" />
                <div className="absolute bottom-1 left-2 h-1 w-1 animate-bounce rounded-full bg-white/80 delay-200" />
                <div className="absolute top-2 left-0 h-1 w-1 animate-bounce rounded-full bg-white/60 delay-300" />
                <div className="absolute right-0 bottom-0 h-1.5 w-1.5 animate-bounce rounded-full bg-white/70 delay-500" />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

PowerUps.propTypes = {
  powerUps: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      x: PropTypes.number.isRequired,
      y: PropTypes.number.isRequired,
      type: PropTypes.oneOf(["arrow", "brush", "mic", "racket"]).isRequired,
      width: PropTypes.number, // Optional for backward compatibility with game logic
      height: PropTypes.number, // Optional for backward compatibility with game logic
    }),
  ).isRequired,
};
