"use client";

import Image from "next/image";
import PropTypes from "prop-types";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import { secureStorage } from "../../utils/secureStorage";

export default function GameModal({ title, onStart }) {
  const [selectedAvatar] = useLocalStorage("selectedAvatar", "pa");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const handleStart = () => {
    // Check if there's saved progress from minigame before starting
    const gameProgress = secureStorage.getGameProgress();

    // Call the original onStart function
    onStart();
  };

  const GetAvatarImage = () => {
    // Use selectedAvatar from localStorage (pa or ps), default use "pa"
    const avatarPrefix = selectedAvatar || "pa";
    return `${basePath}/assets/permainan/player/${avatarPrefix}-still.webp`;
  };

  return (
    <div className="absolute inset-0 z-50 flex aspect-[9/16] h-full items-center justify-center">
      {/* Game Preview Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${basePath}/assets/permainan/bg-gor.webp')`,
          filter: "blur(2px) brightness(0.7)",
        }}
      />

      {/* Ground line preview */}
      {/* <div
        className="absolute left-0 h-1 w-full bg-green-600 opacity-60"
        style={{
          top: "600px",
        }}
      /> */}

      {/* Static Player Preview */}
      <div
        className="absolute z-10"
        style={{
          left: "165px",
          top: "580px",
          width: "120px",
          height: "120px",
        }}
      >
        <Image
          src={`${GetAvatarImage()}`}
          alt="Player preview"
          width={120}
          height={120}
          className="h-full w-full object-contain"
          unoptimized
          style={{
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
          }}
        />
      </div>

      {/* Modal Content */}
      <div className="relative z-20 mx-4 w-full max-w-md items-center justify-center rounded-lg bg-white/90 p-6 text-center text-black backdrop-blur-sm">
        <h1 className="font-komikazoom-regular mb-4 text-3xl font-bold tracking-wider text-black">
          {title}
        </h1>

        <p className="mb-6 text-lg">Bantu Porchi untuk menghindari Malinko!</p>
        <div className="flex w-full items-center justify-center">
          <button
            onClick={handleStart}
            className="hover:bg-purple-1000 flex w-fit transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 sm:text-[16px]"
          >
            MULAI
          </button>
        </div>
      </div>
    </div>
  );
}

GameModal.propTypes = {
  title: PropTypes.string.isRequired,
  onStart: PropTypes.func.isRequired,
};
