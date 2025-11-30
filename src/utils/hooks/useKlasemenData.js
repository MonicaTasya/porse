import { useState, useEffect } from "react";
import fetchStrapi from "@/utils/helpers/fetchStrapi";
import { transformKlasemenData, sortKlasemenData } from "@/utils/helpers/klasemenUtils";

/**
 * Custom hook to fetch and manage klasemen data from Strapi
 * @param {Object} options - Options for the hook
 * @param {number} options.limit - Limit number of results (optional)
 * @param {Object} options.kontingen - Specific kontingen to find (optional)
 * @returns {Object} { klasemenData, loading, error, refetch }
 */
export const useKlasemenData = ({ limit, kontingen } = {}) => {
  const [klasemenData, setKlasemenData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchStrapi("psg-klasemens");

      // Transform and sort data
      const transformed = transformKlasemenData(data);
      const sorted = sortKlasemenData(transformed);

      // Apply limit if specified
      const result = limit ? sorted.slice(0, limit) : sorted;

      setKlasemenData(result);
    } catch (err) {
      console.error("Error fetching klasemen data:", err);
      setError(err);
      setKlasemenData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return {
    klasemenData,
    loading,
    error,
    refetch: fetchData,
  };
};
