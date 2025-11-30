"use client";

import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import { Button } from "@/components/Layout/Button";
import { H3K } from "@/components/Element/Typography";
import { useGame } from "@/modules/permainan/utils/gameContext";
import { strapiApi, clearCurrentGameScore } from "../../utils/strapiUtils";
import { secureStorage } from "../../utils/secureStorage";

export default function EnergyDepletedModal({ onMinigame, onGameOver, isVisible }) {
  const { torches } = useGame();
  const [playerName] = useLocalStorage("playerName", "Player");
  const [playerNIU] = useLocalStorage("playerNIU", "");
  const [playerFaculty] = useLocalStorage("playerFaculty", "Tidak diketahui");
  const [scoreSubmitted, setScoreSubmitted] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  if (!isVisible) return null;

  const handleMinigame = () => {
    // Save current game state to localStorage using secure storage
    const success = secureStorage.setGameProgress(torches);

    if (!success) {
      setSubmissionMessage("⚠️ Terjadi kesalahan saat menyimpan progress");
      return;
    }

    onMinigame();
  };

  const handleGameOver = async () => {
    // Submit score if player data is complete and score is valid
    if (playerName && playerNIU && playerFaculty && torches > 0 && !scoreSubmitted) {
      try {
        // Check existing score
        const existingScore = await strapiApi.checkExistingScore(playerNIU);

        // Only submit if this is a new high score
        if (!existingScore || torches > existingScore) {
          await strapiApi.saveScore({
            nama: playerName,
            niu: playerNIU,
            fakultas: playerFaculty,
            score: torches,
          });

          clearCurrentGameScore();
          setScoreSubmitted(true);
          setSubmissionMessage(`Obor baru ${torches} berhasil disimpan!`);
        } else {
          setSubmissionMessage(`Obor terbanyakmu adalah ${existingScore}`);
        }
      } catch (error) {
        setSubmissionMessage("Gagal menyimpan skor secara otomatis");
      }
    }

    // Clear game progress using secure storage
    secureStorage.clearGameProgress();

    // Reset energy drink to 5 in localStorage for next game using secure storage
    secureStorage.setEnergyDrinks(5);

    // Navigate to leaderboard after 2 seconds to show submission message
    if (torches > 0) {
      setTimeout(() => {
        window.location.href = `${basePath}/permainan/leaderboard`;
      }, 2000);
    } else {
      onGameOver();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="mx-4 max-w-md rounded-xl bg-white p-6 shadow-2xl">
        {/* Title */}
        <div className="mb-6 text-center">
          <H3K className="text-gray-800">Energy Drinks Habis!</H3K>
          <p className="mt-2 text-gray-600">Pilih opsi untuk melanjutkan permainan</p>
        </div>

        {/* Current Stats - Only Torches */}
        <div className="mb-6 rounded-lg bg-gray-100 p-4">
          <div className="flex items-center justify-between text-gray-800">
            <span>Obor Terkumpul:</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-purple-600">{torches}</span>
              <Image
                src={`${basePath}/assets/permainan/collectibles/obor.webp`}
                alt="Obor"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Submission Message */}
        {submissionMessage && (
          <div
            className={`mb-4 rounded p-2 text-center ${
              submissionMessage.includes("berhasil")
                ? "bg-green-100 text-green-700"
                : submissionMessage.includes("terbanyakmu")
                  ? "bg-blue-100 text-blue-700"
                  : "bg-red-100 text-red-700"
            }`}
          >
            {submissionMessage}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="purple" size="lg" className="w-full" onClick={handleMinigame}>
            🎮 Main Minigames
          </Button>

          <Button
            variant="purple"
            size="lg"
            className="w-full"
            onClick={handleGameOver}
            disabled={scoreSubmitted && submissionMessage.includes("berhasil")}
          >
            💀 Game Over
          </Button>
        </div>

        {/* Info Text */}
        <p className="mt-4 text-center text-xs text-gray-500">
          Minigames akan membantu mengisi energy drinks kembali!
        </p>
      </div>
    </div>
  );
}

EnergyDepletedModal.propTypes = {
  onMinigame: PropTypes.func.isRequired,
  onGameOver: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
};
