"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import { strapiApi } from "./utils/strapiUtils";
import Image from "next/image";
import { ArrowLeft, X } from "lucide-react";
import { H4K, B1G, B2G, B3G, B4G } from "@/components/Element/Typography";
import { Button } from "@/components/Layout/Button";

const Leaderboard = () => {
  const router = useRouter();
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [playerNIU] = useLocalStorage("playerNIU", "");

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const getRankColor = (index) => {
    switch (index) {
      case 0:
        return "bg-bright-yellow-600"; // Rank 1
      case 1:
        return "bg-neutral-300"; // Rank 2
      case 2:
        return "bg-orange-400"; // Rank 3
      default:
        return "bg-bright-yellow-200";
    }
  };

  const fetchLeaderboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const rawData = await strapiApi.getLeaderboardData();

      if (!rawData || !Array.isArray(rawData)) {
        setLeaderboardData([]);
        setError("Data leaderboard tidak valid.");
        return;
      }

      const processedData = strapiApi.processLeaderboardData(rawData);
      setLeaderboardData(processedData || []);
    } catch (error) {
      console.error("Error fetching leaderboard data:", error);
      setLeaderboardData([]);
      setError("Gagal memuat data leaderboard. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboardData();
  }, [fetchLeaderboardData]);

  if (loading) {
    return (
      <div className="flex min-h-screen w-full bg-white">
        {/* Left Sidebar */}
        <div className="hidden flex-1 bg-white lg:block"></div>

        {/* Game Container */}
        <div className="relative w-full bg-white lg:w-120 lg:max-w-lg">
          <div className="flex h-screen items-center justify-center">
            <div className="rounded-2xl bg-white p-8 text-center shadow-2xl">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
              <B1G className="text-gray-800">Memuat papan peringkat...</B1G>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden flex-1 bg-white lg:block"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen w-full bg-white">
        {/* Left Sidebar */}
        <div className="hidden flex-1 bg-white lg:block"></div>

        {/* Game Container */}
        <div className="relative w-full bg-white lg:w-120 lg:max-w-lg">
          <div className="flex h-screen items-center justify-center">
            <div className="rounded-2xl bg-white p-8 text-center shadow-2xl">
              <B1G className="mb-4 text-red-600">{error}</B1G>
              <button
                onClick={fetchLeaderboardData}
                className="rounded-lg bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700"
              >
                Coba Lagi
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden flex-1 bg-white lg:block"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-100">
      <div className="relative z-5 mx-auto flex aspect-[9/16] max-h-screen flex-col items-center justify-between gap-4 overflow-hidden bg-white p-4 pt-14 shadow-2xl">
        <div className="z-1 flex flex-row items-start self-start">
          <Button
            variant="purple"
            onClick={() => (window.location.href = `${basePath}/permainan`)}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <B2G>Kembali</B2G>
          </Button>
        </div>

        <div className="shadow-offset-purple overflow-hidden border-[1.5px] border-neutral-300 bg-white">
          <div className="border-b px-6 py-4 text-left">
            <H4K className="text-neutral-1000 text-2xl md:text-3xl">PAPAN PERINGKAT</H4K>
          </div>

          {/* Table menggunakan format seperti Klasemen.js dengan medal untuk top 3 */}
          <div className="p-4">
            {/* Header Table - Sticky */}
            <div className="sticky top-0 z-10 bg-neutral-200 pb-2">
              <table className="w-full">
                <thead>
                  <tr className="text-left">
                    <th className="w-2 md:w-2"></th>
                    <th className="w-12 px-2 py-2 text-center md:px-3">
                      <B3G className="text-neutral-1000 justify-start font-normal md:text-[18px] md:leading-[27px]">
                        Rank
                      </B3G>
                    </th>
                    <th className="px-2 py-2 text-left md:px-3">
                      <B3G className="text-neutral-1000 font-normal md:text-[18px] md:leading-[27px]">
                        Nama
                      </B3G>
                    </th>
                    <th className="px-2 py-2 text-left md:px-3">
                      <B3G className="text-neutral-1000 font-normal md:text-[18px] md:leading-[27px]">
                        Fakultas
                      </B3G>
                    </th>
                    <th className="w-16 px-2 py-2 text-center md:w-20 md:px-3">
                      <div className="flex h-6 items-center justify-start md:h-8">
                        <Image
                          src={`${basePath}/assets/permainan/collectibles/obor.webp`}
                          alt="Total Obor"
                          width={20}
                          height={20}
                          className="h-4 w-4 object-contain md:h-6 md:w-6"
                        />
                      </div>
                    </th>
                  </tr>
                </thead>
              </table>
            </div>

            {/* Scrollable Table Body */}
            <div className="max-h-96 overflow-y-auto md:max-h-[42rem]">
              <table
                className="w-full border-collapse border-spacing-y-3 md:border-spacing-y-4"
                style={{ borderCollapse: "separate" }}
              >
                <tbody>
                  {leaderboardData.length === 0 ? (
                    <tr className="bg-bright-yellow-100">
                      <td className="bg-bright-yellow-200 w-2 md:w-2"></td>
                      <td colSpan="4" className="px-6 py-8 text-center">
                        <B2G className="text-neutral-1000">Belum ada data papan peringkat</B2G>
                      </td>
                    </tr>
                  ) : (
                    leaderboardData.slice(0, 30).map((player, index) => (
                      <tr
                        key={`${player.nama || player.niu}-${player.id}`}
                        className={`bg-bright-yellow-100 ${
                          player.nama === playerNIU || player.niu === playerNIU
                            ? "ring-2 ring-blue-300"
                            : ""
                        }`}
                      >
                        <td className={`w-2 ${getRankColor(index)} md:w-2`}></td>
                        <td className="w-12 px-2 py-2 text-center md:px-3 md:py-3">
                          <B2G className="text-neutral-1000 md:text-[16px] md:leading-[24px]">
                            {index + 1}
                          </B2G>
                        </td>
                        <td className="px-2 py-2 text-left md:px-3 md:py-3">
                          <div className="break-words">
                            <B2G className="text-neutral-1000">{player.nama || "Player"}</B2G>
                          </div>
                        </td>
                        <td className="px-2 py-2 text-center md:px-3 md:py-3">
                          <div className="break-words">
                            <B2G className="text-neutral-1000">{player.fakultas || "Fakultas"}</B2G>
                          </div>
                        </td>
                        <td className="w-16 px-2 py-2 text-center md:w-20 md:px-3 md:py-3">
                          <B2G className="text-neutral-1000 font-medium md:text-[16px] md:leading-[24px]">
                            {player.score?.toLocaleString() || "0"}
                          </B2G>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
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
      {/* Right Sidebar - Hidden on mobile, visible on desktop */}
    </div>
  );
};

export default Leaderboard;
