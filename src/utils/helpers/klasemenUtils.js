/**
 * Calculate total points based on medals
 * @param {number} emas - Gold medals count
 * @param {number} perak - Silver medals count
 * @param {number} perunggu - Bronze medals count
 * @returns {number} Total points
 */
export const calculateTotalPoints = (emas, perak, perunggu) => {
  return emas * 100 + perak * 50 + perunggu * 25;
};

/**
 * Calculate total points with penalty for specific kontingen
 * @param {number} emas - Gold medals count
 * @param {number} perak - Silver medals count
 * @param {number} perunggu - Bronze medals count
 * @param {string} kontingenName - Name of the kontingen
 * @returns {number} Total points with penalty applied
 */
export const calculateTotalPointsWithPenalty = (emas, perak, perunggu, kontingenName) => {
  const basePoints = calculateTotalPoints(emas, perak, perunggu);
  const normalizedName = kontingenName?.toLowerCase().trim() || "";

  // Apply 300 point penalty for Peternakan/Fapet
  if (normalizedName === "peternakan" || normalizedName === "fapet") {
    return Math.max(0, basePoints - 300);
  }

  return basePoints;
};

/**
 * Check if kontingen has penalty
 * @param {string} kontingenName - Name of the kontingen
 * @returns {boolean} True if kontingen has penalty
 */
export const hasPenalty = (kontingenName) => {
  const normalizedName = kontingenName?.toLowerCase().trim() || "";
  return normalizedName === "peternakan" || normalizedName === "fapet";
};

/**
 * Sort klasemen data by total points and medals
 * @param {Array} data - Array of klasemen data
 * @returns {Array} Sorted array
 */
export const sortKlasemenData = (data) => {
  return data.sort((a, b) => {
    // Calculate scores with penalty
    const scoreA = calculateTotalPointsWithPenalty(a.emas, a.perak, a.perunggu, a.kontingen);
    const scoreB = calculateTotalPointsWithPenalty(b.emas, b.perak, b.perunggu, b.kontingen);

    // First, sort by total score (with penalty)
    if (scoreB !== scoreA) return scoreB - scoreA;
    // If total score is equal, sort by gold medals
    if (b.emas !== a.emas) return b.emas - a.emas;
    // If gold medals are equal, sort by silver medals
    if (b.perak !== a.perak) return b.perak - a.perak;
    // If silver medals are equal, sort by bronze medals
    return b.perunggu - a.perunggu;
  });
};

/**
 * Transform raw Strapi data to klasemen format
 * @param {Array} strapiData - Raw data from Strapi
 * @returns {Array} Transformed klasemen data
 */
export const transformKlasemenData = (strapiData) => {
  return strapiData.map((item) => ({
    kontingen: item.kontingen,
    emas: item.emas || 0,
    perak: item.perak || 0,
    perunggu: item.perunggu || 0,
    lastUpdate: item.last_update,
  }));
};

/**
 * Mapping for kontingen names to handle variations
 */
export const kontingenMapping = {
  teknik: ["teknik"],
  vokasi: ["vokasi"],
  fmipa: ["mipa", "fmipa"],
  psikologi: ["psikologi"],
  fapet: ["peternakan", "fapet"],
  faperta: ["pertanian", "faperta"],
  kehutanan: ["kehutanan"],
  fkkmk: ["fkkmk"],
  feb: ["ekonomi", "feb", "ekonomi dan bisnis"],
  biologi: ["biologi"],
  ftp: ["teknologi pertanian", "ftp"],
  fisipol: ["isipol", "fisipol", "ilmu sosial dan ilmu politik"],
  fib: ["ilmu budaya", "fib"],
  hukum: ["hukum"],
  geografi: ["geografi"],
  filsafat: ["filsafat"],
  farmasi: ["farmasi"],
  fkg: ["kedokteran gigi", "fkg"],
  fkh: ["kedokteran hewan", "fkh"],
  pasca: ["pascasarjana", "pasca"],
};

/**
 * Find kontingen index in sorted klasemen data
 * @param {Array} sortedData - Sorted klasemen data
 * @param {Object} kontingen - Kontingen object with slug and title
 * @returns {number} Index of kontingen (-1 if not found)
 */
export const findKontingenIndex = (sortedData, kontingen) => {
  const kontingenSlug = kontingen.slug.toLowerCase();
  const kontingenTitle = kontingen.title.toLowerCase();

  return sortedData.findIndex((item) => {
    const strapiName = item.kontingen.toLowerCase();

    if (strapiName === kontingenTitle || strapiName === kontingenSlug) {
      return true;
    }

    const mappedNames = kontingenMapping[kontingenSlug] || [];
    return mappedNames.some((mapped) => strapiName.includes(mapped) || mapped.includes(strapiName));
  });
};

/**
 * Check if all klasemen data has zero points
 * @param {Array} klasemenData - Array of klasemen data
 * @returns {boolean} True if all entries have zero points
 */
export const allZeroPoints = (klasemenData) => {
  return klasemenData.every(
    (data) => calculateTotalPoints(data.emas, data.perak, data.perunggu) === 0,
  );
};
