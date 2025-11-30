"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import PropTypes from "prop-types";

export default function PowerUpDisplay({ activePowerUps }) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const newTimeLeft = {};

      Object.entries(activePowerUps).forEach(([type, powerUp]) => {
        if (powerUp && powerUp.endTime && powerUp.endTime > now) {
          newTimeLeft[type] = Math.ceil((powerUp.endTime - now) / 1000);
        }
      });

      setTimeLeft(newTimeLeft);
    }, 100);

    return () => clearInterval(interval);
  }, [activePowerUps]);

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

  const getPowerUpName = (type) => {
    switch (type) {
      case "arrow":
        return "Destroyer";
      case "brush":
        return "Magnet";
      case "mic":
        return "Double Jump";
      case "racket":
        return "Double Torch";
      default:
        return type;
    }
  };

  const activePowerUpEntries = Object.entries(timeLeft).filter(([, time]) => time > 0);

  if (activePowerUpEntries.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 space-y-2">
      {activePowerUpEntries.map(([type, time]) => (
        <div
          key={type}
          className="flex items-center space-x-2 rounded-lg bg-black/70 p-2 backdrop-blur-sm"
        >
          {/* Power-up Icon */}
          <div className="relative">
            <Image
              src={getPowerUpImage(type)}
              alt={getPowerUpName(type)}
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              unoptimized
            />
            {/* Glowing effect */}
            <div className="absolute inset-0 animate-pulse rounded-full bg-white/20" />
          </div>

          {/* Power-up Info */}
          <div className="text-white">
            <div className="text-xs font-semibold">{getPowerUpName(type)}</div>
            <div className="text-xs text-yellow-300">{time}s</div>
          </div>
        </div>
      ))}
    </div>
  );
}

PowerUpDisplay.propTypes = {
  activePowerUps: PropTypes.object.isRequired,
};
