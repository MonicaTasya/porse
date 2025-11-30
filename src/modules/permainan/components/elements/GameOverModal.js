"use client";

import PropTypes from "prop-types";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import { useEffect, useState } from "react";
import Image from "next/image";
import { strapiApi, clearCurrentGameScore } from "../../utils/strapiUtils";
import { Button } from "@/components/Layout/Button";
import { secureStorage } from "../../utils/secureStorage";

export default function GameOverModal({ score, torches, onRestart, onBackToMenu }) {
  const [playerName] = useLocalStorage("playerName", "Player");
  const [playerNIU] = useLocalStorage("playerNIU", "");
  const [playerFaculty] = useLocalStorage("playerFaculty", "Tidak diketahui");
  const [scoreSubmitted, setScoreSubmitted] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const handleLeaderboardClick = () => {
    // Reset energy drink to 5 using secure storage
    secureStorage.setEnergyDrinks(5);
    // Navigate to leaderboard
    window.location.href = `${basePath}/permainan/leaderboard`;
  };

  const handleRestartClick = () => {
    // Reset energy drink to 5 using secure storage
    secureStorage.setEnergyDrinks(5);
    // Call the original onRestart function
    onRestart();
  };

  useEffect(() => {
    const autoSubmitScore = async () => {
      // Check if player data is complete and score is valid
      if (!playerName || !playerNIU || !playerFaculty || torches <= 0 || scoreSubmitted) {
        return;
      }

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
    };

    autoSubmitScore();
  }, [torches, playerName, playerNIU, playerFaculty, scoreSubmitted]);
  return (
    <div className="absolute inset-0 z-50 flex aspect-[9/16] h-full items-center justify-center bg-black/70">
      <div className="mx-4 w-full max-w-md rounded-lg bg-white p-8 text-center text-black">
        <div className="mb-6">
          <div className="mb-4 rounded-lg bg-gray-100 p-4">
            <h3 className="mb-2 text-lg font-bold">Jumlah Obormu</h3>
            <div className="mb-2 flex items-center justify-center space-x-2">
              <div className="text-neutral-1000 text-3xl font-bold">{torches}</div>

              <Image
                src={`${basePath}/assets/permainan/collectibles/obor.webp`}
                alt="Obor"
                width={40}
                height={40}
              />
            </div>
          </div>

          <div className="text-sm text-gray-700">
            {submissionMessage && (
              <div
                className={`mt-3 rounded p-2 ${
                  submissionMessage.includes("berhasil")
                    ? "bg-green-100 text-green-700"
                    : submissionMessage.includes("terbanyakmu")
                      ? "text-neutral-1000"
                      : "text-neutral-1000"
                }`}
              >
                {submissionMessage}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button variant="purple" onClick={onBackToMenu}>
            MAIN LAGI
          </Button>
          <div className="flex flex-row justify-center gap-12">
            <Button
              variant="purple"
              onClick={() => (window.location.href = `${basePath}/permainan`)}
            >
              KEMBALI KE MENU
            </Button>
            <Button
              variant="purple"
              onClick={() => (window.location.href = `${basePath}/permainan/leaderboard`)}
            >
              LIHAT LEADERBOARD
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

GameOverModal.propTypes = {
  score: PropTypes.number,
  torches: PropTypes.number.isRequired,
  onRestart: PropTypes.func.isRequired,
  onBackToMenu: PropTypes.func,
};
