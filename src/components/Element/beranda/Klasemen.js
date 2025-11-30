"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/Layout/Button";
import { ArrowUpRight } from "lucide-react";
import { useKlasemenData } from "@/utils/hooks/useKlasemenData";
import { allZeroPoints } from "@/utils/helpers/klasemenUtils";
import { B2G, B2K, B3G, B4G } from "../Typography";

const KlasemenBeranda = () => {
  const { klasemenData: rawData, loading } = useKlasemenData({ limit: 5 });

  // Transform data to match component's expected format
  const klasemenData = rawData.map((item) => ({
    namaFakultas: item.kontingen,
    emas: item.emas,
    perak: item.perak,
    perunggu: item.perunggu,
    lastUpdate: item.lastUpdate,
  }));

  return (
    <div
      data-aos="fade-right"
      className="shadow-offset-purple order-2 mt-9 border border-neutral-300 bg-neutral-100 p-6 lg:order-1 lg:mt-0 lg:w-fit"
    >
      <div className="flex items-center justify-between">
        <B2K className="md:text-[20px] md:leading-[30px]">Klasemen Teratas</B2K>
        <Link href={"/klasemen"}>
          <Button variant="purple" className="xs:text-base hover:none text-[3vw]">
            <B2G>Klasemen Teratas</B2G>
            <ArrowUpRight className="xs:h-[24px] xs:w-[24px] h-[4vw] w-[4vw]" />
          </Button>
        </Link>
      </div>

      <div className="mt-4">
        <table className="w-full border-collapse text-[2.5vw] md:text-[2vw] lg:text-[1.2vw] xl:text-base">
          <thead>
            <tr className="xs:text-xs text-[2.5vw] font-normal">
              <th className="w-8 px-2 py-2 text-left font-normal">
                <B4G className="md:text-[12px] md:leading-[18px]">Rank</B4G>
              </th>
              <th className="xs:min-w-[120px] min-w-[90px] px-2 py-2 text-left font-normal sm:w-44">
                <B4G className="md:text-[12px] md:leading-[18px]">Kontingen</B4G>
              </th>
              <th className="w-10 px-2 py-2 text-center">
                <div className="flex justify-center">
                  <Image
                    src="/2025/porsenigama/assets/beranda/klasemen/medali-emas.svg"
                    alt="Medali Emas"
                    width={24}
                    height={24}
                    className="h-8 w-8 object-contain"
                  />
                </div>
              </th>
              <th className="w-10 px-2 py-2 text-center">
                <div className="flex justify-center">
                  <Image
                    src="/2025/porsenigama/assets/beranda/klasemen/medali-perak.svg"
                    alt="Medali Perak"
                    width={24}
                    height={24}
                    className="h-8 w-8 object-contain"
                  />
                </div>
              </th>
              <th className="w-10 px-2 py-2 text-center">
                <div className="flex justify-center">
                  <Image
                    src="/2025/porsenigama/assets/beranda/klasemen/medali-perunggu.svg"
                    alt="Medali Perunggu"
                    width={24}
                    height={24}
                    className="h-8 w-8 object-contain"
                  />
                </div>
              </th>
              <th className="w-6 px-2 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? // Loading state
                Array.from({ length: 5 }).map((_, index) => (
                  <tr
                    key={`loading-${index}`}
                    className={index % 2 === 0 ? "bg-bright-yellow-100" : ""}
                  >
                    <td className="px-2 py-2 text-center">
                      <div className="h-4 w-4 animate-pulse rounded bg-neutral-300"></div>
                    </td>
                    <td className="px-2 py-2">
                      <div className="h-4 animate-pulse rounded bg-neutral-300"></div>
                    </td>
                    <td className="px-2 py-2 text-center">
                      <div className="mx-auto h-4 w-8 animate-pulse rounded bg-neutral-300"></div>
                    </td>
                    <td className="px-2 py-2 text-center">
                      <div className="mx-auto h-4 w-8 animate-pulse rounded bg-neutral-300"></div>
                    </td>
                    <td className="px-2 py-2 text-center">
                      <div className="mx-auto h-4 w-8 animate-pulse rounded bg-neutral-300"></div>
                    </td>
                    <td className="px-2 py-2">
                      <div className="h-6 w-6 animate-pulse rounded-full bg-neutral-300"></div>
                    </td>
                  </tr>
                ))
              : // Data state
                klasemenData.map((item, index) => {
                  const isAllZero = allZeroPoints(klasemenData);

                  return (
                    <tr
                      key={`klasemen-${index}`}
                      className={index % 2 === 0 ? "bg-bright-yellow-100" : ""}
                    >
                      <td className="px-2 py-2 text-center">
                        <B3G className="md:text-[16px] md:leading-[24px]">
                          {isAllZero ? "--" : `${index + 1}`}
                        </B3G>
                      </td>
                      <td className="px-2 py-2">
                        <div className="break-words">???</div>
                      </td>
                      <td className="px-2 py-2 text-center whitespace-nowrap">
                        <B3G className="md:text-[16px] md:leading-[24px]">?</B3G>
                      </td>
                      <td className="px-2 py-2 text-center whitespace-nowrap">
                        <B3G className="md:text-[16px] md:leading-[24px]">?</B3G>
                      </td>
                      <td className="px-2 py-2 text-center whitespace-nowrap">
                        <B3G className="md:text-[16px] md:leading-[24px]">?</B3G>
                      </td>
                      <td className="px-2 py-2"></td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KlasemenBeranda;
