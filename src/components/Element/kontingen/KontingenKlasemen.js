"use client";

import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { useKontingenKlasemen } from "@/utils/hooks/useKontingenKlasemen";
import {
  calculateTotalPoints,
  calculateTotalPointsWithPenalty,
  hasPenalty,
} from "@/utils/helpers/klasemenUtils";
import { B3G } from "@/components/Element/Typography";

const KontingenKlasemen = ({ kontingen }) => {
  const { klasemenData, kontingenRank, allKontingenZero, loading, error } =
    useKontingenKlasemen(kontingen);

  if (loading) {
    return (
      <div className="shadow-offset-blue bg-light-blue-900 p-6 text-neutral-100">
        Memuat Data Klasemen...
      </div>
    );
  }

  if (error || !klasemenData) {
    return (
      <div className="shadow-offset-blue bg-light-blue-900 p-6 text-neutral-100">
        Gagal memuat data klasemen...
      </div>
    );
  }

  const totalPoints = calculateTotalPoints(
    klasemenData.emas,
    klasemenData.perak,
    klasemenData.perunggu,
  );

  const totalPointsWithPenalty = calculateTotalPointsWithPenalty(
    klasemenData.emas,
    klasemenData.perak,
    klasemenData.perunggu,
    kontingen.title,
  );

  const showPenalty = hasPenalty(kontingen.title);

  return (
    <>
      <div className="shadow-offset-blue bg-light-blue-900 p-6 text-neutral-100">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-lg text-white">Rank</span>
            <span className="self-baseline text-xl font-bold">
              {allKontingenZero ? "--" : kontingenRank < 10 ? `0${kontingenRank}` : kontingenRank}
            </span>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold">{kontingen.title}</div>
          </div>
        </div>

        <hr className="mb-6 border-neutral-100/80" />

        {/* Medal Statistics */}
        <div className="mb-6 flex justify-center gap-6">
          <div className="text-center">
            <Image
              src="/2025/porsenigama/assets/beranda/klasemen/medali-emas.svg"
              width={60}
              height={60}
              className="mx-auto mb-2 w-[3rem]"
              alt="Gold Medal"
            />
            <div className="text-sm font-medium">{klasemenData.emas} Medali</div>
            <div className="text-xs text-neutral-300">({klasemenData.emas * 100} Poin)</div>
          </div>
          <div className="text-center">
            <Image
              src="/2025/porsenigama/assets/beranda/klasemen/medali-perak.svg"
              width={60}
              height={60}
              className="mx-auto mb-2 w-[3rem]"
              alt="Silver Medal"
            />
            <div className="text-sm font-medium">{klasemenData.perak} Medali</div>
            <div className="text-xs text-neutral-300">({klasemenData.perak * 50} Poin)</div>
          </div>
          <div className="text-center">
            <Image
              src="/2025/porsenigama/assets/beranda/klasemen/medali-perunggu.svg"
              width={60}
              height={60}
              className="mx-auto mb-2 w-[3rem]"
              alt="Bronze Medal"
            />
            <div className="text-sm font-medium">{klasemenData.perunggu} Medali</div>
            <div className="text-xs text-neutral-300">({klasemenData.perunggu * 25} Poin)</div>
          </div>
        </div>

        {/* Total Points */}
        <div className="rounded bg-neutral-100 p-4 text-center text-neutral-950">
          <div className="flex items-center justify-center gap-2">
            <div className="text-sm font-semibold">Total Poin {totalPointsWithPenalty}</div>
            {showPenalty && (
              <div className="bg-dark-pink-600 flex h-6 w-6 items-center justify-center">
                <B3G className="text-[12px] leading-[18px] font-bold text-white">!</B3G>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Penalty Information */}
      {showPenalty && (
        <div className="shadow-offset-blue mt-6 border-2 bg-white p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex-shrink-0">
              <div className="bg-dark-pink-600 flex h-6 w-6 items-center justify-center">
                <B3G className="text-[12px] leading-[18px] font-bold text-white lg:text-[14px] lg:leading-[16px]">
                  !
                </B3G>
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semi-bold text-[15px] text-neutral-950 lg:text-base">
                Pengurangan Nilai
              </div>
            </div>
          </div>
          <hr className="border-neutral-1000 mb-3" />
          <div>
            <B3G className="font-semi-bold text-neutral-950">
              Fakultas Peternakan mendapatkan Pengurangan Nilai sejumlah 300 poin berdasarkan surat
              keputusan nomor 315/P-I/PSG/FORKOM/X/2025.
            </B3G>
          </div>
        </div>
      )}
    </>
  );
};

KontingenKlasemen.propTypes = {
  kontingen: PropTypes.shape({
    title: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
  }).isRequired,
};

export default KontingenKlasemen;
