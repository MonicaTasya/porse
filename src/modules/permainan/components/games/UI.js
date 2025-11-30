"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import PropTypes from "prop-types";
import { Dot, Link, Pause } from "lucide-react";
import EnergyDrinks from "./EnergyDrinks";
import { Button } from "@/components/Layout/Button";

export default function GameUI({ score, torches, activePowerUps, onPause, onEnergyRefill }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [timeLeft, setTimeLeft] = useState({});

  // Update powerup countdown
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

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-20 p-3 sm:p-4">
        <div className="flex justify-between">
          {/* Left side */}
          <div className="pl-3 sm:pl-0">
            {/* Pause button - using global Button component */}
            <Button
              onClick={onPause}
              variant="purple"
              size="lgIcon"
              className="cursor-pointer shadow-lg"
            >
              <Pause className="h-6 w-6" />
            </Button>
          </div>

          <div className="flex flex-col items-end space-y-2 pr-1 sm:pr-0">
            {/* Torch counter with background */}
            <div className="bg-opacity-80 flex items-center gap-2 space-x-1 rounded-lg bg-purple-600 px-3 py-2 shadow-lg">
              <span className="font-bold text-white">
                {typeof torches === "number" ? torches : 0}
              </span>
              <Image
                src={`${basePath}/assets/permainan/collectibles/obor.webp`}
                alt="Obor"
                width={20}
                height={20}
                unoptimized
                className="object-contain"
              />
            </div>

            {/* Energy drinks and plus button - now separated */}
            <div className="flex items-center space-x-2">
              <EnergyDrinks path={"main"} />
            </div>
          </div>
        </div>
      </div>

      {/* PowerUp Display - bottom left inside portrait area */}
      <div className="absolute bottom-3 left-10 z-50 space-y-2 sm:bottom-4 sm:left-4">
        {Object.entries(timeLeft)
          .filter(([, time]) => time > 0)
          .map(([type, time]) => (
            <div
              key={type}
              className="bg-opacity-80 flex items-center space-x-2 rounded-lg bg-purple-600 p-2 shadow-lg"
            >
              {/* Power-up Icon */}
              <div className="relative">
                <Image
                  src={getPowerUpImage(type)}
                  alt={getPowerUpName(type)}
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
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
    </>
  );
}

GameUI.propTypes = {
  score: PropTypes.number,
  torches: PropTypes.number.isRequired,
  activePowerUps: PropTypes.object,
  onPause: PropTypes.func.isRequired,
  onEnergyRefill: PropTypes.func.isRequired,
};
