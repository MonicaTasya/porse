"use client";

import Image from "next/image";
import PropTypes from "prop-types";

export default function Collectibles({ collectibles }) {
  const getCollectibleImage = (type) => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    switch (type) {
      case "torch":
        return `${basePath}/assets/permainan/collectibles/obor.webp`;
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
      container: "w-12 h-12 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14",
      image: "48", // Base size for mobile (increased from 40), will be scaled by container classes
    };
  };

  const getGlowEffect = (type) => {
    switch (type) {
      case "torch":
        return "shadow-lg shadow-orange-400/60 animate-pulse";
      case "arrow":
        return "shadow-lg shadow-blue-400/60 animate-pulse";
      case "brush":
        return "shadow-lg shadow-purple-400/60 animate-pulse";
      case "mic":
        return "shadow-lg shadow-green-400/60 animate-pulse";
      case "racket":
        return "shadow-lg shadow-red-400/60 animate-pulse";
      default:
        return "shadow-lg shadow-yellow-400/60 animate-pulse";
    }
  };

  return (
    <>
      {collectibles.map((collectible) => {
        const { container, image } = getResponsiveSize();

        return (
          <div
            key={collectible.id}
            className="absolute z-10 flex items-center justify-center"
            style={{
              left: `${collectible.x}px`,
              top: `${collectible.y}px`,
            }}
          >
            {/* Hitbox Visual - bg-blue-500 (bigger) */}
            {/* <div
              className="absolute z-0 border-2 border-blue-500 bg-blue-500/30"
              style={{
                width: "60px",
                height: "60px",
                transform: "translate(-50%, -50%)",
                left: "50%",
                top: "50%",
              }}
            /> */}

            {/* Collectible Container with responsive sizing */}
            <div className={`relative ${container} flex items-center justify-center`}>
              {/* Background glow effect */}
              <div
                className={`absolute inset-0 rounded-full ${getGlowEffect(collectible.type)} scale-110`}
              />

              {/* Additional pulsing glow for torch */}
              {collectible.type === "torch" && (
                <div className="absolute inset-0 scale-150 animate-ping rounded-full bg-orange-400/30 blur-sm" />
              )}

              {/* Collectible Image */}
              <div className="relative z-10">
                <Image
                  src={getCollectibleImage(collectible.type)}
                  alt={`Collectible ${collectible.type}`}
                  width={parseInt(image)}
                  height={parseInt(image)}
                  className={`${container} object-contain drop-shadow-lg transition-transform hover:scale-110`}
                  unoptimized
                />
              </div>

              {/* Sparkle effect overlay */}
              <div className="absolute inset-0 animate-pulse">
                <div className="absolute top-1 right-1 h-1 w-1 animate-bounce rounded-full bg-white/80" />
                <div className="absolute bottom-1 left-1 h-0.5 w-0.5 animate-bounce rounded-full bg-white/60 delay-150" />
                <div className="absolute top-1/2 left-0 h-0.5 w-0.5 animate-bounce rounded-full bg-white/40 delay-300" />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

Collectibles.propTypes = {
  collectibles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      x: PropTypes.number.isRequired,
      y: PropTypes.number.isRequired,
      type: PropTypes.oneOf(["torch", "arrow", "brush", "mic", "racket"]).isRequired,
    }),
  ).isRequired,
};
