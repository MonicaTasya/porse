"use client";

import { useState } from "react";
import Image from "next/image";
import PropTypes from "prop-types";
import { ArrowLeft } from "lucide-react";

const AvatarSelection = ({ onSelect, onBack, selectedAvatar }) => {
  const [currentSelection, setCurrentSelection] = useState(selectedAvatar || "");

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const avatars = [
    {
      id: "pa",
      name: "Atlet",
      image: `${basePath}/assets/permainan/player/pa-still.webp`,
    },
    {
      id: "ps",
      name: "Seniman",
      image: `${basePath}/assets/permainan/player/ps-still.webp`,
    },
  ];

  const handleAvatarSelect = (avatarId) => {
    setCurrentSelection(avatarId);
  };

  const handleConfirm = () => {
    if (currentSelection) {
      onSelect(currentSelection);
    }
  };

  return (
    <div className="flex w-full items-center justify-center bg-neutral-100">
      <div className="relative z-5 mx-auto flex aspect-[9/16] h-screen flex-col items-center justify-center overflow-hidden bg-white p-4 pt-14 pb-34 shadow-2xl">
        <div className="aspect shadow-offset-purple w-full max-w-4xl border-[1.5px] bg-white p-8">
          <h2 className="font-komikazoom-regular mb-8 text-center text-3xl font-bold tracking-wider text-gray-800">
            Pilih Porchi mu
          </h2>

          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {avatars.map((avatar) => (
              <button
                key={avatar.id}
                type="button"
                className={`cursor-pointer rounded-lg border-4 p-4 text-center transition-all duration-200 ${
                  currentSelection === avatar.id
                    ? "bg-bright-yellow-100 border-[1.5px] border-gray-400 shadow-lg"
                    : "border-[1.5px] border-gray-300 bg-gray-50 transition-all duration-200 hover:border-gray-400 hover:shadow-md"
                }`}
                onClick={() => handleAvatarSelect(avatar.id)}
                aria-label={`Pilih avatar ${avatar.name}`}
              >
                <div className="mb-4 flex justify-center">
                  <div className="relative h-32 w-32">
                    <Image src={avatar.image} alt={avatar.name} fill className="object-contain" />
                  </div>
                </div>
                {currentSelection === avatar.id && (
                  <h3 className="text-[14px] font-bold text-purple-600 sm:text-[16px]">
                    {avatar.name}
                  </h3>
                )}{" "}
                {currentSelection !== avatar.id && (
                  <h3 className="text-[14px] font-bold text-gray-500 sm:text-[16px]">
                    {avatar.name}
                  </h3>
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-between gap-4">
            <button
              onClick={onBack}
              type="submit"
              className="hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 md:text-[16px]"
            >
              <ArrowLeft />
              Kembali
            </button>

            <button
              onClick={handleConfirm}
              disabled={!currentSelection}
              className={`hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 md:text-[16px] ${
                currentSelection
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "cursor-not-allowed bg-gray-400"
              }`}
            >
              Mulai Bermain
            </button>
          </div>
        </div>
        <Image
          src="/2025/porsenigama/assets/beranda/galeri/hexagonal.webp"
          alt="background"
          width={200}
          height={100}
          className="absolute -bottom-30 left-0 rotate-180 object-contain"
        />
        <Image
          src="/2025/porsenigama/assets/beranda/galeri/fotografer-porsenigama.svg"
          alt="decoration"
          width={150}
          height={200}
          className="absolute top-0 right-0 object-contain"
        />
      </div>
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kanan.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute right-0 object-contain"
      />
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kiri.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute left-0 object-contain"
      />
    </div>
  );
};

AvatarSelection.propTypes = {
  onSelect: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  selectedAvatar: PropTypes.string,
};

export default AvatarSelection;
