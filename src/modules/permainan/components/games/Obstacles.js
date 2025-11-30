"use client";

import Image from "next/image";
import PropTypes from "prop-types";

export default function Obstacles({ obstacles }) {
  const getObstacleImage = (type) => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    switch (type) {
      case "goal":
        return `${basePath}/assets/permainan/obstacles/gawang.webp`;
      case "net":
        return `${basePath}/assets/permainan/obstacles/net.webp`;
      case "canvas":
        return `${basePath}/assets/permainan/obstacles/canvas.webp`;
      case "rock":
        return `${basePath}/assets/permainan/obstacles/batu.webp`;
      default:
        return null;
    }
  };

  const getResponsiveSize = (type = "default") => {
    const sizes = {
      rock: {
        container: "w-15 h-15 sm:w-17 sm:h-17 md:w-18 md:h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22",
        pixels: {
          base: 60, // mobile
          sm: 68, // small screens
          md: 72, // tablets
          lg: 80, // desktop
          xl: 88, // large desktop
        },
      },
      default: {
        container: "w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 lg:w-22 lg:h-22 xl:w-24 xl:h-24",
        pixels: {
          base: 64, // mobile
          sm: 72, // small screens
          md: 80, // tablets
          lg: 88, // desktop
          xl: 96, // large desktop
        },
      },
    };

    return sizes[type] || sizes.default;
  };

  // Get current screen size for hitbox calculations (client-side only)
  const getCurrentPixelSize = (type = "default") => {
    if (typeof window === "undefined") return getResponsiveSize(type).pixels.base;

    const width = window.innerWidth;
    const size = getResponsiveSize(type);

    if (width >= 1280) return size.pixels.xl; // xl breakpoint
    if (width >= 1024) return size.pixels.lg; // lg breakpoint
    if (width >= 768) return size.pixels.md; // md breakpoint
    if (width >= 640) return size.pixels.sm; // sm breakpoint
    return size.pixels.base; // base mobile
  };

  const getResponsiveHitbox = (type = "default") => {
    const currentSize = getCurrentPixelSize(type);
    return {
      width: currentSize,
      height: currentSize,
    };
  };

  if (typeof window !== "undefined") {
    window.getObstacleResponsiveHitbox = getResponsiveHitbox;
  }

  const getObstacleEffects = (type) => {
    switch (type) {
      case "net":
        return "";
      case "canvas":
        return "";
      case "goal":
        return "";
      case "rock":
      case "rock1":
      case "rock2":
      case "rock3":
        return "";
      default:
        return "";
    }
  };

  const getObstacleColor = (type) => {
    switch (type) {
      case "net":
        return ""; // Red block - jump only
      case "canvas":
        return ""; // Blue block - duck only
      case "goal":
        return ""; // Yellow block - jump or duck
      case "rock1":
      case "rock2":
      case "rock3":
        return ""; // Gray block - can stand on
      default:
        return "";
    }
  };

  const getObstacleIcon = (type) => {
    switch (type) {
      case "net":
        return ""; // Net tennis
      case "canvas":
        return ""; // Canvas with legs
      case "goal":
        return ""; // Goal
      case "rock1":
      case "rock2":
      case "rock3":
        return ""; // Rock
      default:
        return null;
    }
  };

  const getObstacleLabel = (type) => {
    switch (type) {
      case "net":
        return "";
      case "canvas":
        return "";
      case "goal":
        return "";
      case "rock1":
      case "rock2":
      case "rock3":
        return "";
      default:
        return "";
    }
  };

  const renderRockBlocks = (obstacle) => {
    const rockTypes = {
      rock1: 1,
      rock2: 2,
      rock3: 3,
    };

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const blockCount = rockTypes[obstacle.type] || 1;
    const { container } = getResponsiveSize("rock");
    const currentSize = getCurrentPixelSize("rock");
    const blocks = [];

    for (let i = 0; i < blockCount; i++) {
      blocks.push(
        <div
          key={i}
          className="absolute"
          style={{
            left: `${i * currentSize}px`,
            top: "0px",
          }}
        >
          {/* Hitbox Visual for Rock - bg-red-500 */}
          {/* <div
            className="absolute z-0 border-2 border-red-500 bg-red-500/30"
            style={{
              width: `${currentSize}px`,
              height: `${currentSize}px`,
            }}
          /> */}

          <div
            className={`${container} ${getObstacleEffects("rock")} relative z-10 overflow-hidden rounded-lg`}
          >
            <Image
              src={`${basePath}/assets/permainan/obstacles/batu.webp`}
              alt="Rock obstacle"
              width={currentSize}
              height={currentSize}
              className="h-full w-full object-contain transition-transform hover:scale-105"
              unoptimized
            />
          </div>
        </div>,
      );
    }

    return (
      <div
        className="absolute z-5"
        style={{
          left: `${obstacle.x}px`,
          top: `${obstacle.y}px`,
        }}
      >
        {blocks}
      </div>
    );
  };
  return (
    <>
      {obstacles.map((obstacle) => {
        const { container } = getResponsiveSize("default");
        const currentSize = getCurrentPixelSize("default");

        return (
          <div key={obstacle.id}>
            {["rock1", "rock2", "rock3"].includes(obstacle.type) ? (
              renderRockBlocks(obstacle)
            ) : getObstacleImage(obstacle.type) ? (
              <div
                className="absolute z-5 flex items-center justify-center"
                style={{
                  left: `${obstacle.x}px`,
                  top: `${obstacle.y}px`,
                }}
              >
                {/* Hitbox Visual - bg-red-500 */}
                {/* <div
                  className="absolute z-0 border-2 border-red-500 bg-red-500/30"
                  style={{
                    width: `${currentSize}px`,
                    height: `${currentSize}px`,
                  }}
                /> */}

                <div
                  className={`${obstacle.type === "canvas" ? "h-24 w-16 sm:h-28 sm:w-18 md:h-32 md:w-20 lg:h-36 lg:w-22 xl:h-40 xl:w-24" : container} ${getObstacleEffects(obstacle.type)} relative z-10 flex items-center justify-center overflow-hidden rounded-lg`}
                >
                  <Image
                    src={getObstacleImage(obstacle.type)}
                    alt={`Obstacle ${obstacle.type}`}
                    width={currentSize}
                    height={obstacle.type === "canvas" ? currentSize * 1.6 : currentSize}
                    className="h-full w-full object-contain transition-transform hover:scale-105"
                    unoptimized
                  />

                  {/* Warning pulse effect for dangerous obstacles */}
                  {(obstacle.type === "net" || obstacle.type === "canvas") && (
                    <div className="absolute inset-0 animate-ping rounded-lg bg-red-400/20" />
                  )}
                </div>
              </div>
            ) : (
              <div
                className="absolute z-5 flex items-center justify-center"
                style={{
                  left: `${obstacle.x}px`,
                  top: `${obstacle.y}px`,
                }}
              >
                {/* Hitbox Visual - bg-red-500 */}
                {/* <div
                  className="absolute z-0 border-2 border-red-500 bg-red-500/30"
                  style={{
                    width: `${currentSize}px`,
                    height: `${currentSize}px`,
                  }}
                /> */}

                <div
                  className={`${container} ${getObstacleColor(obstacle.type)} ${getObstacleEffects(obstacle.type)} relative z-10 flex flex-col items-center justify-center overflow-hidden rounded-lg border-2 text-xs font-bold text-white`}
                >
                  {/* Icon */}
                  <div className="text-lg">{getObstacleIcon(obstacle.type)}</div>

                  {/* Label */}
                  <div className="mt-1 text-xs">{getObstacleLabel(obstacle.type)}</div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

Obstacles.propTypes = {
  obstacles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      x: PropTypes.number.isRequired,
      y: PropTypes.number.isRequired,
      type: PropTypes.oneOf(["net", "canvas", "goal", "rock1", "rock2", "rock3"]).isRequired,
      width: PropTypes.number,
      height: PropTypes.number,
    }),
  ).isRequired,
};
