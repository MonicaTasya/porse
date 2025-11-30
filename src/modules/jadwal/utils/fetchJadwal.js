import fetchStrapi from "@/utils/helpers/fetchStrapi";

/**
 * Fetch jadwal data from Strapi with filtering and transformation
 * @param {Object} options - Filtering options
 * @param {string} options.day - Filter by specific day
 * @param {string} options.date - Filter by specific date
 * @param {string} options.month - Filter by specific month
 * @param {string} options.year - Filter by specific year
 * @param {string} options.event - Filter by specific event/sport
 * @returns {Promise<Array>} Array of jadwal data
 */
export const fetchJadwalData = async (options = {}) => {
  try {
    const { day, date, month, year, event } = options;

    let queryParams = "";
    const filters = [];

    if (day) {
      filters.push(`filters[day][$eq]=${encodeURIComponent(day)}`);
    }

    if (date) {
      // Try both padded and unpadded date formats
      filters.push(`filters[date][$eq]=${encodeURIComponent(date)}`);
    }

    if (month) {
      filters.push(`filters[month][$eq]=${encodeURIComponent(month)}`);
    }

    if (year) {
      filters.push(`filters[year][$eq]=${encodeURIComponent(year)}`);
    }

    if (event) {
      filters.push(`filters[event][$containsi]=${encodeURIComponent(event)}`);
    }

    if (filters.length > 0) {
      queryParams = `?${filters.join("&")}`;
    }

    let data = await fetchStrapi(`psg-jadwals${queryParams}`);

    // If no data found and we have a date filter, try alternative formats
    if ((!data || data.length === 0) && date) {
      // Try with unpadded date
      const alternativeFilters = [];
      if (day) alternativeFilters.push(`filters[day][$eq]=${encodeURIComponent(day)}`);
      if (date)
        alternativeFilters.push(
          `filters[date][$eq]=${encodeURIComponent(parseInt(date).toString())}`,
        );
      if (month) alternativeFilters.push(`filters[month][$eq]=${encodeURIComponent(month)}`);
      if (year) alternativeFilters.push(`filters[year][$eq]=${encodeURIComponent(year)}`);
      if (event) alternativeFilters.push(`filters[event][$containsi]=${encodeURIComponent(event)}`);

      const alternativeQueryParams =
        alternativeFilters.length > 0 ? `?${alternativeFilters.join("&")}` : "";

      data = await fetchStrapi(`psg-jadwals${alternativeQueryParams}`);
    }

    if (!data || !Array.isArray(data)) {
      return [];
    }

    // Transform data to match component expectations
    const transformedData = data.map((item) => {
      const attributes = item.attributes || item;

      return {
        day: attributes.day,
        date: attributes.date,
        month: attributes.month,
        year: attributes.year,
        hour: attributes.hour,
        kontingen_home: attributes.kontingen_home,
        kontingen_away: attributes.kontingen_away,
        location: attributes.location,
        event: attributes.event,
        lomba: attributes.lomba,
        score_home: attributes.score_home,
        score_away: attributes.score_away,
        juara_1: attributes.juara_1,
        juara_2: attributes.juara_2,
        juara_3: attributes.juara_3,
      };
    });

    return transformedData.sort((a, b) => {
      const timeA = a.hour || "00:00";
      const timeB = b.hour || "00:00";
      return timeA.localeCompare(timeB);
    });
  } catch (error) {
    console.error("Error fetching jadwal data:", error);
    throw error;
  }
};

export default fetchJadwalData;
