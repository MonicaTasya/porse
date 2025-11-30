"use client";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import React, { useState, useEffect } from "react";
import fetchStrapi from "@/utils/helpers/fetchStrapi";
import { B3G, B4G, H6K, B1K } from "@/components/Element/Typography";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";

// Fallback data jika API gagal
const fallbackKlasemenData = [
  { namaFakultas: "Data sedang dimuat", emas: 0, perak: 0, perunggu: 0 },
  { namaFakultas: "Data sedang dimuat", emas: 0, perak: 0, perunggu: 0 },
  { namaFakultas: "Data sedang dimuat", emas: 0, perak: 0, perunggu: 0 },
  { namaFakultas: "Data sedang dimuat", emas: 0, perak: 0, perunggu: 0 },
  { namaFakultas: "Data sedang dimuat", emas: 0, perak: 0, perunggu: 0 },
];

const KlasemenPage = () => {
  const [klasemenData, setKlasemenData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState("");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchStrapi("psg-klasemens");

        const transformedData = data
          .map((item) => ({
            namaFakultas: item.kontingen,
            emas: item.emas,
            perak: item.perak,
            perunggu: item.perunggu,
            lastUpdate: item.last_update,
          }))
          .sort((a, b) => {
            // Calculate scores with penalty
            const normalizedNameA = a.namaFakultas.toLowerCase().trim();
            const normalizedNameB = b.namaFakultas.toLowerCase().trim();

            const baseScoreA = a.emas * 100 + a.perak * 50 + a.perunggu * 25;
            const baseScoreB = b.emas * 100 + b.perak * 50 + b.perunggu * 25;

            // Apply penalty for Peternakan/Fapet
            const scoreA =
              normalizedNameA === "peternakan" || normalizedNameA === "fapet"
                ? Math.max(0, baseScoreA - 300)
                : baseScoreA;
            const scoreB =
              normalizedNameB === "peternakan" || normalizedNameB === "fapet"
                ? Math.max(0, baseScoreB - 300)
                : baseScoreB;

            // First, sort by total score (with penalty)
            if (scoreB !== scoreA) return scoreB - scoreA;
            // If total score is equal, sort by gold medals
            if (b.emas !== a.emas) return b.emas - a.emas;
            // If gold medals are equal, sort by silver medals
            if (b.perak !== a.perak) return b.perak - a.perak;
            // If silver medals are equal, sort by bronze medals
            return b.perunggu - a.perunggu;
          });

        // Find the latest update date
        const latestUpdate = transformedData.reduce((latest, item) => {
          const itemDate = new Date(item.lastUpdate);
          return itemDate > new Date(latest) ? item.lastUpdate : latest;
        }, transformedData[0]?.lastUpdate || "");

        setLastUpdate(latestUpdate);
        setKlasemenData(transformedData);
      } catch (error) {
        // Gunakan fallback data jika API gagal
        setKlasemenData(fallbackKlasemenData);
        setLastUpdate(new Date().toISOString());
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Animasi untuk question mark yang muncul berurutan dengan fade
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setIsFading(false);
      }, 500);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getRankColor = (index, allZero = false) => {
    if (allZero) {
      return "bg-bright-yellow-200";
    }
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

  const calculateTotalPoints = (emas, perak, perunggu) => {
    return emas * 100 + perak * 50 + perunggu * 25;
  };

  // Function to calculate total points with penalty
  const calculateTotalPointsWithPenalty = (emas, perak, perunggu, namaFakultas) => {
    const basePoints = calculateTotalPoints(emas, perak, perunggu);
    const normalizedName = namaFakultas.toLowerCase().trim();

    // Apply 300 point penalty for Peternakan/Fapet
    if (normalizedName === "peternakan" || normalizedName === "fapet") {
      return Math.max(0, basePoints - 300); // Ensure points don't go below 0
    }

    return basePoints;
  };

  // Mapping nama fakultas dari API ke slug kontingen
  const kontingenSlugMap = {
    teknik: "teknik",
    "sekolah vokasi": "sv",
    vokasi: "sv",
    mipa: "mipa",
    "fakultas matematika dan ilmu pengetahuan alam": "mipa",
    "sekolah pascasarjana": "pasca",
    pascasarjana: "pasca",
    psikologi: "psikologi",
    peternakan: "peternakan",
    fapet: "peternakan",
    pertanian: "pertanian",
    faperta: "pertanian",
    kehutanan: "kehutanan",
    "fakultas kedokteran, kesehatan masyarakat, dan keperawatan": "fkkmk",
    fkkmk: "fkkmk",
    "fakultas ekonomi dan bisnis": "feb",
    feb: "feb",
    biologi: "biologi",
    "fakultas teknologi pertanian": "ftp",
    ftp: "ftp",
    "fakultas ilmu sosial dan ilmu politik": "fisipol",
    fisipol: "fisipol",
    "fakultas ilmu budaya": "fib",
    fib: "fib",
    hukum: "hukum",
    geografi: "geografi",
    filsafat: "filsafat",
    farmasi: "farmasi",
    "fakultas kedokteran gigi": "fkg",
    fkg: "fkg",
    "fakultas kedokteran hewan": "fkh",
    fkh: "fkh",
  };

  // Create slug from faculty name using mapping
  const createSlug = (name) => {
    const normalizedName = name.toLowerCase().trim();
    return (
      kontingenSlugMap[normalizedName] ||
      normalizedName.replace(/\s+/g, "-").replace(/[^\w-]+/g, "")
    );
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Tidak diketahui";
    const date = new Date(dateString);
    const formatted = date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const time = date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${formatted} ${time} WIB`;
  };

  return (
    <DefaultLayout
      className="text-neutral-1000 relative overflow-hidden bg-white bg-no-repeat"
      style={{
        backgroundImage:
          "url('/2025/porsenigama/assets/klasemen/petir-ungu-kiri.svg'), url('/2025/porsenigama/assets/klasemen/petir-ungu-kanan.svg'), url('/2025/porsenigama/assets/klasemen/petir-abu-kiri.svg'), url('/2025/porsenigama/assets/klasemen/petir-abu-kanan.svg')",
        backgroundPosition: "0% 100%, 100% 100%, 0% 0%, 100% 0%",
        backgroundSize: "32%, 32%, 30%, 30%",
      }}
      decoration={
        <>
          <Image
            className="pointer-events-none absolute bottom-0 left-1/2 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/klasemen/gor-pancas-ungu.svg"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <Image
        className="pointer-events-none absolute -top-[7%] -left-[18%] z-0 hidden w-[17.5rem] md:block lg:-left-[16%]"
        src="/2025/porsenigama/assets/klasemen/michael-jackson.webp"
        alt="michael-jackson"
        width={600}
        height={600}
      />
      <Image
        className="pointer-events-none absolute top-[30%] -right-[18%] z-0 hidden w-[17.5rem] md:block lg:-right-[15%]"
        src="/2025/porsenigama/assets/klasemen/tarian-tradisional.webp"
        alt="tarian-tradisional"
        width={600}
        height={600}
      />
      <NavbarResolver />
      <div className="shadow-offset-purple relative z-10 mb-9 border border-neutral-300 bg-white p-4 md:mb-11 md:p-6">
        <header className="norder-neutral-1000 border-b pb-4 md:pb-3">
          <H6K className="md:text-[34px] md:leading-[51px]">Klasemen porsenigama</H6K>
          <div className="mt-4 md:mt-6">
            <div className="flex items-center gap-2 md:gap-4">
              <B4G className="md:text-[16px] md:leading-[24px]">Pembobotan</B4G>
              <div className="flex gap-2 md:gap-3">
                <div className="flex items-center gap-1 md:gap-2">
                  <Image
                    src="/2025/porsenigama/assets/klasemen/bola-emas.svg"
                    width={21}
                    height={21}
                    alt="bola-emas"
                    className="h-4 w-4 md:h-[21px] md:w-[21px]"
                  />
                  <B4G className="md:text-[16px] md:leading-[24px]">100</B4G>
                </div>
                <B3G className="md:text-[20px] md:leading-[30px]">|</B3G>
                <div className="flex items-center gap-1 md:gap-2">
                  <Image
                    src="/2025/porsenigama/assets/klasemen/bola-perak.svg"
                    width={21}
                    height={21}
                    alt="bola-perak"
                    className="h-4 w-4 md:h-[21px] md:w-[21px]"
                  />
                  <B4G className="md:text-[16px] md:leading-[24px]">50</B4G>
                </div>
                <B3G className="md:text-[20px] md:leading-[30px]">|</B3G>
                <div className="flex items-center gap-1 md:gap-2">
                  <Image
                    src="/2025/porsenigama/assets/klasemen/bola-perunggu.svg"
                    width={21}
                    height={21}
                    alt="bola-emas"
                    className="h-4 w-4 md:h-[21px] md:w-[21px]"
                  />
                  <B4G className="md:text-[16px] md:leading-[24px]">25</B4G>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <B4G className="max-w-1/2 md:text-[16px] md:leading-[24px]">
                Perolehan medali akan diperhitungkan jika terdapat{" "}
                <span className="font-bold">minimal 5 kontingen</span> atau{" "}
                <span className="font-bold">3 kontingen untuk judo & kempo</span>
              </B4G>

              <div className="flex items-end">
                <B4G className="text-right md:text-[16px] md:leading-[24px]">
                  Terakhir diperbaharui: <br />
                  {formatDate(lastUpdate)}
                </B4G>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-6">
          <div className="overflow-x-auto md:overflow-x-visible">
            <table
              className="w-full border-collapse border-spacing-y-3 md:border-spacing-y-4"
              style={{ borderCollapse: "separate" }}
            >
              <thead>
                <tr className="text-left">
                  <th className="w-2 md:w-2"></th>
                  <th className="w-0 px-1 py-2 md:px-3">
                    <B3G className="font-normal md:text-[16px] md:leading-[24px]">Rank</B3G>
                  </th>
                  <th className="px-1 py-2 md:min-w-[120px] md:px-3">
                    <B3G className="font-normal md:text-[16px] md:leading-[24px]">Kontingen</B3G>
                  </th>
                  <th className="w-8 px-1 text-center md:w-16 md:px-3">
                    <div className="flex justify-center">
                      <Image
                        src="/2025/porsenigama/assets/beranda/klasemen/medali-emas.svg"
                        alt="Medali Emas"
                        width={20}
                        height={20}
                        className="h-4 w-4 object-contain md:h-7 md:w-7"
                      />
                    </div>
                  </th>
                  <th className="w-8 px-1 text-center md:w-16 md:px-3">
                    <div className="flex justify-center">
                      <Image
                        src="/2025/porsenigama/assets/beranda/klasemen/medali-perak.svg"
                        alt="Medali Perak"
                        width={20}
                        height={20}
                        className="h-4 w-4 object-contain md:h-7 md:w-7"
                      />
                    </div>
                  </th>
                  <th className="w-8 px-1 text-center md:w-16 md:px-3">
                    <div className="flex justify-center">
                      <Image
                        src="/2025/porsenigama/assets/beranda/klasemen/medali-perunggu.svg"
                        alt="Medali Perunggu"
                        width={20}
                        height={20}
                        className="h-4 w-4 object-contain md:h-7 md:w-7"
                      />
                    </div>
                  </th>
                  <th className="px-1 py-2 text-center md:px-3">
                    <B3G className="font-normal md:text-[16px] md:leading-[24px]">Poin</B3G>
                  </th>
                  <th className="w-8 md:w-12"></th>
                </tr>
              </thead>
              <tbody>
                {loading
                  ? Array.from({ length: 8 }).map((_, index) => (
                      // eslint-disable-next-line react/jsx-indent
                      <tr key={`loading-${index}`} className="bg-bright-yellow-100">
                        <td className={`w-2 ${getRankColor(index)} md:w-2`}></td>
                        <td className="px-1 py-2 md:px-3 md:py-3">
                          <div className="h-3 w-4 animate-pulse rounded bg-neutral-300 md:h-4 md:w-8"></div>
                        </td>
                        <td className="px-1 py-2 md:px-3 md:py-3">
                          <div className="h-3 w-16 animate-pulse rounded bg-neutral-300 md:h-4 md:w-24"></div>
                        </td>
                        <td className="px-1 py-2 text-center md:px-3 md:py-3">
                          <div className="mx-auto h-3 w-4 animate-pulse rounded bg-neutral-300 md:h-4 md:w-8"></div>
                        </td>
                        <td className="px-1 py-2 text-center md:px-3 md:py-3">
                          <div className="mx-auto h-3 w-4 animate-pulse rounded bg-neutral-300 md:h-4 md:w-8"></div>
                        </td>
                        <td className="px-1 py-2 text-center md:px-3 md:py-3">
                          <div className="mx-auto h-3 w-4 animate-pulse rounded bg-neutral-300 md:h-4 md:w-8"></div>
                        </td>
                        <td className="px-1 py-2 text-center md:px-3 md:py-3">
                          <div className="mx-auto h-3 w-6 animate-pulse rounded bg-neutral-300 md:h-4 md:w-12"></div>
                        </td>
                        <td className="px-1 py-2 md:px-3 md:py-3">
                          <div className="h-4 w-4 animate-pulse rounded bg-neutral-300 md:h-6 md:w-6"></div>
                        </td>
                      </tr>
                    ))
                  : klasemenData.map((item, index) => {
                      const allZero = klasemenData.every(
                        (data) => calculateTotalPoints(data.emas, data.perak, data.perunggu) === 0,
                      );
                      const slug = createSlug(item.namaFakultas);
                      const isTop5 = index < 5;

                      return (
                        <tr
                          key={`klasemen-${index}`}
                          className={`bg-bright-yellow-100 transition-colors ${
                            isTop5 ? "cursor-default" : "hover:bg-bright-yellow-200 cursor-pointer"
                          }`}
                          onClick={() => {
                            if (!isTop5) {
                              window.location.href = `/2025/porsenigama/kontingen/${slug}?from=klasemen`;
                            }
                          }}
                        >
                          <td className={`w-2 ${getRankColor(index, allZero)} md:w-2`}></td>
                          <td className="px-1 py-2 md:px-3 md:py-3">
                            <B3G className="text-center md:text-[20px] md:leading-[30px]">
                              {allZero ? "--" : index + 1}
                            </B3G>
                          </td>
                          <td className="px-1 py-2 md:px-3 md:py-3">
                            <div className="flex items-center gap-2 break-words md:gap-3">
                              <B1K
                                className={`font-bold transition-opacity duration-500 md:text-[24px] md:leading-[36px] ${
                                  isTop5 && isFading ? "opacity-0" : "opacity-100"
                                }`}
                              >
                                {isTop5 ? "???" : item.namaFakultas}
                              </B1K>
                              {!isTop5 &&
                                (item.namaFakultas.toLowerCase().trim() === "peternakan" ||
                                  item.namaFakultas.toLowerCase().trim() === "fapet") && (
                                  <div className="bg-dark-pink-600 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center md:h-7 md:w-7">
                                    <B3G className="text-[10px] leading-[16px] font-bold text-white md:text-[16px] md:leading-[24px]">
                                      !
                                    </B3G>
                                  </div>
                                )}
                            </div>
                          </td>
                          <td className="px-1 py-2 text-center md:px-3 md:py-3">
                            <B3G
                              className={`transition-opacity duration-500 md:text-[20px] md:leading-[30px] ${isTop5 && isFading ? "opacity-0" : "opacity-100"}`}
                            >
                              {isTop5 ? "?" : item.emas}
                            </B3G>
                          </td>
                          <td className="px-1 py-2 text-center md:px-3 md:py-3">
                            <B3G
                              className={`transition-opacity duration-500 md:text-[20px] md:leading-[30px] ${isTop5 && isFading ? "opacity-0" : "opacity-100"}`}
                            >
                              {isTop5 ? "?" : item.perak}
                            </B3G>
                          </td>
                          <td className="px-1 py-2 text-center md:px-3 md:py-3">
                            <B3G
                              className={`transition-opacity duration-500 md:text-[20px] md:leading-[30px] ${isTop5 && isFading ? "opacity-0" : "opacity-100"}`}
                            >
                              {isTop5 ? "?" : item.perunggu}
                            </B3G>
                          </td>
                          <td className="px-1 py-2 text-center md:px-3 md:py-3">
                            <B3G
                              className={`font-bold transition-opacity duration-500 md:text-[20px] md:leading-[30px] ${isTop5 && isFading ? "opacity-0" : "opacity-100"}`}
                            >
                              {isTop5
                                ? "???"
                                : calculateTotalPointsWithPenalty(
                                    item.emas,
                                    item.perak,
                                    item.perunggu,
                                    item.namaFakultas,
                                  )}
                            </B3G>
                          </td>
                          <td className="px-1 py-2 md:px-3 md:py-3">
                            {isTop5 ? (
                              <div className="flex h-6 w-6 items-center justify-center md:h-8 md:w-8">
                                <ChevronRight size={14} className="text-neutral-400 md:hidden" />
                                <ChevronRight
                                  size={18}
                                  className="hidden text-neutral-400 md:block"
                                />
                              </div>
                            ) : (
                              <Link href={`/kontingen/${slug}?from=klasemen`}>
                                <button
                                  className="flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-neutral-200 md:h-8 md:w-8"
                                  type="button"
                                  aria-label={`View details for ${item.namaFakultas}`}
                                >
                                  <ChevronRight size={14} className="md:hidden" />
                                  <ChevronRight size={18} className="hidden md:block" />
                                </button>
                              </Link>
                            )}
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Informasi Pelanggaran */}
      <div className="shadow-offset-purple relative z-10 mb-9 flex items-center gap-4 border border-neutral-300 bg-white p-4 md:mb-11 md:p-6">
        <div className="flex-shrink-0">
          <div className="bg-dark-pink-600 flex h-6 w-6 items-center justify-center md:h-9 md:w-9">
            <B3G className="font-bold text-white md:text-[20px] md:leading-[30px]">!</B3G>
          </div>
        </div>
        <div className="flex-1 items-center">
          <B3G className="text-neutral-1000 md:text-[18px] md:leading-[28px]">
            Pengurangan Nilai sejumlah 300 poin berdasarkan surat keputusan nomor
            315/P-I/PSG/FORKOM/X/2025
          </B3G>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default KlasemenPage;
