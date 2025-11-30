"use client";

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { H4K } from "@/components/Element/Typography";
import fetchJadwalData from "@/modules/jadwal/utils/fetchJadwal";
import CardJadwalKontingen from "./CardJadwalKontingen";

const KontingenSchedule = ({ kontingen }) => {
  const [jadwalData, setJadwalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchKontingenJadwal = async () => {
      try {
        setLoading(true);

        const all = await fetchJadwalData();
        let raw = [];

        if (Array.isArray(all) && all.length > 0) {
          const kontingenTitle = kontingen.title.toLowerCase();

          const today = new Date();
          today.setHours(0, 0, 0, 0);

          raw = all.filter((item) => {
            const eventDate = new Date();
            if (item.date && item.month && item.year) {
              const monthNames = [
                "januari",
                "februari",
                "maret",
                "april",
                "mei",
                "juni",
                "juli",
                "agustus",
                "september",
                "oktober",
                "november",
                "desember",
              ];

              const monthIndex = monthNames.findIndex(
                (month) => month.toLowerCase() === item.month.toLowerCase(),
              );

              if (monthIndex !== -1) {
                eventDate.setFullYear(parseInt(item.year), monthIndex, parseInt(item.date));
                eventDate.setHours(0, 0, 0, 0);
              }
            }

            if (eventDate < today) {
              return false;
            }

            const kontingenHome = (item.kontingen_home || "").toString().trim();
            const kontingenAway = (item.kontingen_away || "").toString().trim();

            const hasHome = kontingenHome.length > 0;
            const hasAway = kontingenAway.length > 0;

            if ((hasHome && !hasAway) || (!hasHome && hasAway)) {
              return true;
            }

            if (hasHome && hasAway) {
              const matchesHome = kontingenHome.toLowerCase() === kontingenTitle;
              const matchesAway = kontingenAway.toLowerCase() === kontingenTitle;
              return matchesHome || matchesAway;
            }

            return false;
          });

          raw.sort((a, b) => {
            const getEventDate = (item) => {
              const eventDate = new Date();
              if (item.date && item.month && item.year) {
                const monthNames = [
                  "januari",
                  "februari",
                  "maret",
                  "april",
                  "mei",
                  "juni",
                  "juli",
                  "agustus",
                  "september",
                  "oktober",
                  "november",
                  "desember",
                ];

                const monthIndex = monthNames.findIndex(
                  (month) => month.toLowerCase() === item.month.toLowerCase(),
                );

                if (monthIndex !== -1) {
                  eventDate.setFullYear(parseInt(item.year), monthIndex, parseInt(item.date));
                  eventDate.setHours(0, 0, 0, 0);
                }
              }
              return eventDate;
            };

            const dateA = getEventDate(a);
            const dateB = getEventDate(b);

            return dateA.getTime() - dateB.getTime();
          });
        }

        setJadwalData(raw);
        setError(null);
      } catch (err) {
        console.error("Error fetching kontingen jadwal:", err);
        setError(err);
        setJadwalData([]);
      } finally {
        setLoading(false);
      }
    };

    if (kontingen) {
      fetchKontingenJadwal();
    }
  }, [kontingen]);

  if (loading) {
    return (
      <div className="shadow-offset-blue bg-light-blue-900 min-h-[36.5rem] border border-neutral-300 p-6 text-neutral-100">
        <H4K className="mb-4 text-2xl md:text-3xl lg:text-4xl">JADWAL LOMBA</H4K>
        <div className="flex items-center justify-center py-8">
          <div className="text-neutral-200">Memuat jadwal...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shadow-offset-blue bg-light-blue-900 min-h-[36.5rem] border border-neutral-300 p-6 text-neutral-100">
        <H4K className="mb-4 text-2xl md:text-3xl lg:text-4xl">JADWAL LOMBA</H4K>
        <div className="flex items-center justify-center py-8">
          <div className="text-red-300">Error memuat jadwal. Silakan coba lagi.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="shadow-offset-blue bg-light-blue-900 min-h-[36.5rem] border border-neutral-300 p-6 text-neutral-100">
      <H4K className="mb-4 text-2xl md:text-3xl lg:text-4xl">JADWAL LOMBA</H4K>

      <div className="max-h-[31rem] overflow-y-auto">
        {jadwalData && jadwalData.length > 0 ? (
          <CardJadwalKontingen jadwalData={jadwalData} basePath="/2025/porsenigama" />
        ) : (
          <div className="rounded-md border border-neutral-200 bg-neutral-100 p-4 text-neutral-900">
            Belum ada jadwal untuk kontingen ini.
          </div>
        )}
      </div>
    </div>
  );
};

KontingenSchedule.propTypes = {
  kontingen: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default KontingenSchedule;
