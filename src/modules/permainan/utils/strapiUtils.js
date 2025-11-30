const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export const strapiApi = {
  async saveScore(scoreData) {
    try {
      const response = await fetch(`${STRAPI_URL}/api/psgleaderboards`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            nama: scoreData.nama,
            niu: scoreData.niu,
            fakultas: scoreData.fakultas,
            score: scoreData.score,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error saving score to Strapi:", error);
      throw error;
    }
  },

  async getLeaderboardData() {
    try {
      const response = await fetch(`${STRAPI_URL}/api/psgleaderboards?sort=score:desc`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result.data || [];
    } catch (error) {
      console.error("Error fetching leaderboard data:", error);
      throw error;
    }
  },

  processLeaderboardData(rawData) {
    const niuScoreMap = new Map();

    if (!Array.isArray(rawData)) {
      return [];
    }

    rawData.forEach((item) => {
      if (!item || typeof item !== "object") {
        return;
      }

      const { nama, niu, fakultas, score } = item;

      if (!nama || !niu || !fakultas || typeof score !== "number") {
        return;
      }

      if (!niuScoreMap.has(niu) || niuScoreMap.get(niu).score < score) {
        niuScoreMap.set(niu, {
          nama,
          niu,
          fakultas,
          score,
          id: item.id,
        });
      }
    });

    // sorting dan returning top 30 scores (bisa diubah kalo mau 10 atau lainnya pokokmen bisa wes)
    return Array.from(niuScoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 30); // Batasi hanya 30 entri teratas
  },

  // cek apakah ada niu yang sama, kalo ada return score tertingginya
  async checkExistingScore(niu) {
    try {
      const response = await fetch(`${STRAPI_URL}/api/psgleaderboards?filters[niu][$eq]=${niu}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      const data = result.data || [];

      if (data.length === 0) return null;

      const validScores = data
        .filter((item) => item && typeof item.score === "number")
        .map((item) => item.score);

      if (validScores.length === 0) return null;

      return Math.max(...validScores);
    } catch (error) {
      console.error("Error checking existing score:", error);
      return null;
    }
  },
};

export const saveGameScore = (torches) => {
  if (typeof window === "undefined") return; // Check for SSR
  if (torches > 0) {
    localStorage.setItem("currentGameScore", torches.toString());
    localStorage.setItem("lastGameTimestamp", Date.now().toString());
  }
};

export const getCurrentGameScore = () => {
  if (typeof window === "undefined") return 0; // Check for SSR
  const score = localStorage.getItem("currentGameScore");
  return score ? parseInt(score, 10) : 0;
};

export const clearCurrentGameScore = () => {
  if (typeof window === "undefined") return; // Check for SSR
  localStorage.removeItem("currentGameScore");
  localStorage.removeItem("lastGameTimestamp");
};

export const getPlayerData = () => {
  if (typeof window === "undefined") {
    return {
      nama: "",
      niu: "",
      fakultas: "",
    };
  }

  return {
    nama: localStorage.getItem("playerName") || "",
    niu: localStorage.getItem("playerNIU") || "",
    fakultas: localStorage.getItem("playerFaculty") || "",
  };
};

export const FACULTIES = [
  "Psikologi",
  "Teknik",
  "Hukum",
  "Ilmu Budaya",
  "Ekonomika dan Bisnis",
  "Kedokteran, Kesehatan Masyarakat, dan Keperawatan",
  "Matematika dan Ilmu Pengetahuan Alam",
  "Pertanian",
  "Kehutanan",
  "Kedokteran Hewan",
  "Kedokteran Gigi",
  "Ilmu Sosial dan Ilmu Politik",
  "Peternakan",
  "Teknologi Pertanian",
  "Sekolah Vokasi",
  "Geografi",
  "Filsafat",
  "Farmasi",
  "Biologi",
  "Pascasarjana",
];
