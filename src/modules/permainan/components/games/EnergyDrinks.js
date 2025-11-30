"use client";
import Image from "next/image";
import { useGame } from "@/modules/permainan/utils/gameContext";
import PropTypes from "prop-types";
import { Plus } from "lucide-react";
import { secureStorage } from "../../utils/secureStorage";

const EnergyDrinks = ({ path }) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const { energyDrinks, torches } = useGame();

  const handleMinigameClick = (e) => {
    e.preventDefault();

    // Save current game progress using secure storage
    const success = secureStorage.setGameProgress(torches);

    if (!success) {
      alert("⚠️ Terjadi kesalahan saat menyimpan progress. Mohon refresh halaman.");
      return;
    }

    // Navigate to minigame
    window.location.href = `/2025/porsenigama/permainan/minigame`;
  };

  return (
    <>
      {/* Energy drinks container with purple background */}
      <div className="flex items-center space-x-1 rounded-lg bg-purple-600 px-3 py-1">
        {[...Array(5)].map((_, index) => (
          <Image
            key={index}
            src={`${basePath}/assets/permainan/ui/${index < energyDrinks ? "energy-1" : "energy-0"}.webp`}
            alt={`Energy Drink ${index + 1}`}
            width={20}
            height={20}
            unoptimized
            className="object-contain"
          />
        ))}
      </div>

      {/* Plus button separate from energy drinks */}
      {path === "main" ? (
        <button
          onClick={handleMinigameClick}
          className="hover:bg-purple-1000 cursor-pointer rounded-lg bg-purple-600 p-2 text-sm font-bold text-white transition-colors"
        >
          <Plus className="size-6" />
        </button>
      ) : null}
    </>
  );
};

EnergyDrinks.propTypes = {
  path: PropTypes.string.isRequired,
};

export default EnergyDrinks;
