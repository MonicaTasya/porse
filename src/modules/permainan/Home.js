"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import UserInfoForm from "./components/elements/UserInfoForm";
import VideoPlayer from "./components/elements/VideoPlayer";
import AvatarSelection from "./components/elements/AvatarSelection";
import GalleryModal from "./components/elements/GalleryModal";
import DesktopWarningModal from "./components/elements/DesktopWarningModal";
import { B2G } from "@/components/Element/Typography";
import { Button } from "@/components/Layout/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Play, Archive } from "lucide-react";
import { PiRankingLight } from "react-icons/pi";

const Home = () => {
  const [currentStep, setCurrentStep] = useState("home");
  const [showGallery, setShowGallery] = useState(false);
  const router = useRouter();

  // LocalStorage hooks
  const [playerName, setPlayerName] = useLocalStorage("playerName", "");
  const [playerNIU, setPlayerNIU] = useLocalStorage("playerNIU", "");
  const [playerFaculty, setPlayerFaculty] = useLocalStorage("playerFaculty", "");
  const [selectedAvatar, setSelectedAvatar] = useLocalStorage("selectedAvatar", "");

  const handlePlayClick = () => {
    setCurrentStep("userInfo");
  };

  const handleGalleryClick = () => {
    setShowGallery(true);
  };

  const handleLeaderboardClick = () => {
    router.push("/permainan/leaderboard");
  };

  const handleUserInfoSubmit = (formData) => {
    setPlayerName(formData.name);
    setPlayerNIU(formData.niu);
    setPlayerFaculty(formData.faculty);
    setCurrentStep("video");
  };

  const handleVideoEnd = () => {
    setCurrentStep("avatarSelection");
  };

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
    router.push("/permainan/main");
  };

  const handleBackToHome = () => {
    setCurrentStep("home");
  };

  if (currentStep === "userInfo") {
    return (
      <UserInfoForm
        onSubmit={handleUserInfoSubmit}
        onBack={handleBackToHome}
        initialData={{
          name: playerName,
          niu: playerNIU,
          faculty: playerFaculty,
        }}
      />
    );
  }

  if (currentStep === "video") {
    return <VideoPlayer onVideoEnd={handleVideoEnd} onSkip={handleVideoEnd} />;
  }

  if (currentStep === "avatarSelection") {
    return (
      <AvatarSelection
        onSelect={handleAvatarSelect}
        onBack={() => setCurrentStep("video")}
        selectedAvatar={selectedAvatar}
      />
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-100">
      <div className="relative z-5 mx-auto flex aspect-[9/16] h-screen flex-col items-center justify-between overflow-hidden bg-white p-4 pt-14 pb-34 shadow-2xl">
        <div className="z-1 flex flex-row items-start self-start">
          <Link href={"/"}>
            <Button variant={"purple"} className="items-center">
              <ArrowLeft />
              <B2G>Kembali ke Beranda</B2G>
            </Button>
          </Link>
        </div>

        <h1 className="font-komikazoom-regular text-center text-[70px] leading-20 font-bold tracking-wider text-black sm:text-[80px] sm:leading-28">
          Gelora Juara
        </h1>

        <div className="flex w-full flex-col gap-4">
          <button
            onClick={handlePlayClick}
            className="hover:bg-purple-1000 flex w-full transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 sm:text-[16px]"
          >
            {" "}
            <Play />
            Mulai
          </button>

          <div className="flex w-full flex-row gap-4">
            <button
              onClick={handleGalleryClick}
              className="hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 md:text-[16px]"
            >
              <Archive />
              Koleksi
            </button>

            <button
              onClick={handleLeaderboardClick}
              className="hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 sm:text-[16px]"
            >
              <PiRankingLight className="size-6" />
              Papan Peringkat
            </button>
          </div>
        </div>

        {/* Gallery Modal */}
        {showGallery && <GalleryModal isOpen={showGallery} onClose={() => setShowGallery(false)} />}

        {/* Desktop Warning Modal */}
        <DesktopWarningModal />

        {/* background */}
        <Image
          src="/2025/porsenigama/assets/permainan/player/ps-still.webp"
          alt="background"
          width={120}
          height={100}
          className="absolute -bottom-20 -left-5 object-contain"
        />
        <Image
          src="/2025/porsenigama/assets/permainan/player/pa-still.webp"
          alt="background"
          width={120}
          height={100}
          className="absolute -right-5 -bottom-20 object-contain"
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

export default Home;
