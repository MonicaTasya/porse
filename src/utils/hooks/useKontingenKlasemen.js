import { useState, useEffect } from "react";
import { useKlasemenData } from "./useKlasemenData";
import { findKontingenIndex, allZeroPoints } from "@/utils/helpers/klasemenUtils";

/**
 * Custom hook to get klasemen data for a specific kontingen
 * @param {Object} kontingen - Kontingen object with slug and title
 * @returns {Object} { klasemenData, kontingenRank, allKontingenZero, loading, error }
 */
export const useKontingenKlasemen = (kontingen) => {
  const { klasemenData: allKlasemen, loading, error } = useKlasemenData();
  const [klasemenData, setKlasemenData] = useState(null);
  const [kontingenRank, setKontingenRank] = useState(null);
  const [allKontingenZero, setAllKontingenZero] = useState(false);

  useEffect(() => {
    if (!loading && allKlasemen.length > 0 && kontingen) {
      // Check if all kontingen have zero points
      const allZero = allZeroPoints(allKlasemen);
      setAllKontingenZero(allZero);

      const kontingenIndex = findKontingenIndex(allKlasemen, kontingen);

      if (kontingenIndex !== -1) {
        setKontingenRank(kontingenIndex + 1);
        setKlasemenData(allKlasemen[kontingenIndex]);
      } else {
        setKontingenRank("--");
        setKlasemenData({
          kontingen: kontingen.title,
          emas: 0,
          perak: 0,
          perunggu: 0,
        });
      }
    }
  }, [allKlasemen, loading, kontingen]);

  return {
    klasemenData,
    kontingenRank,
    allKontingenZero,
    loading,
    error,
  };
};
