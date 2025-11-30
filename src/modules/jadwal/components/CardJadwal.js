"use client";

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { B1G, B3G, B4G } from "@/components/Element/Typography";
import fetchJadwalData from "../utils/fetchJadwal";

const slugify = (s) => {
  if (!s && s !== 0) return "";
  return String(s).toLowerCase().trim().replace(/\s+/g, "-");
};

const CardJadwal = ({
  jadwalData,
  basePath = "",
  filterDay = null,
  filterDate = null,
  filterMonth = null,
  filterYear = null,
  filterEvent = null,
}) => {
  const [strapiJadwal, setStrapiJadwal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        setLoading(true);

        // Build options from provided filters. If no filter is provided and
        // parent didn't pass `jadwalData`, default to today's date so we
        // don't fetch the entire dataset but show relevant today schedule.
        const options = {};
        const hasAnyFilter = filterDay || filterDate || filterMonth || filterYear || filterEvent;

        // If parent already provided jadwalData, skip fetching.
        if (jadwalData && jadwalData.length > 0) {
          setStrapiJadwal([]);
          setLoading(false);
          return;
        }

        if (hasAnyFilter) {
          if (filterDay) options.day = filterDay;
          if (filterDate) options.date = filterDate;
          if (filterMonth) options.month = filterMonth;
          if (filterYear) options.year = filterYear;
          if (filterEvent) options.event = filterEvent;
        } else {
          // Default to today's date (use long month and weekday strings to match existing data shape)
          const now = new Date();
          options.date = String(now.getDate());
          options.month = now.toLocaleString(undefined, { month: "long" });
          options.year = String(now.getFullYear());
          options.day = now.toLocaleString(undefined, { weekday: "long" });
        }

        const data = await fetchJadwalData(options);
        setStrapiJadwal(data || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching jadwal data:", err);
        setError(err);
        setStrapiJadwal([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJadwal();
  }, [filterDay, filterDate, filterMonth, filterYear, filterEvent, jadwalData]);

  // Priority: props > strapi data > empty array
  const jadwalToShow =
    jadwalData && jadwalData.length > 0 ? jadwalData : strapiJadwal.length > 0 ? strapiJadwal : [];

  return (
    <div className="h-full space-y-[3vw] overflow-y-auto lg:space-y-[1.5vw]">
      {jadwalToShow && jadwalToShow.length > 0 ? (
        jadwalToShow.map((item, index) => {
          const lombaKey = slugify(item.lomba || item.event);
          return (
            <div key={index} className="group flex w-full overflow-hidden bg-transparent">
              {/* Left image */}
              <div className="flex">
                <div className="relative w-[17vw] sm:w-[6rem] md:w-[7rem] lg:w-[9rem]">
                  <Image
                    src={`${basePath}/assets/cabang-lomba/card/${lombaKey}-card.webp`}
                    alt={item.lomba || item.event}
                    width={450}
                    height={450}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right content */}
              <div className="flex flex-1 flex-col justify-center gap-2 bg-purple-800 p-3 pr-4 text-white">
                <div className="flex items-center justify-between">
                  <B4G className="xs:text-[12px] text-[2.2vw] lg:text-[16px]">
                    {item.hour} WIB | {item.date} {item.month} {item.year}
                  </B4G>
                  <B4G className="xs:text-[14px] text-[2.5vw] font-bold whitespace-nowrap md:text-[12px] lg:text-[16px] lg:whitespace-normal">
                    {item.event}
                  </B4G>
                </div>

                <hr className="xs:my-2 my-0 w-full border-t border-white/40" />

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-komikazoom-regular xs:text-[24px] mb-2 text-[4.5vw] leading-[30px] lg:mb-1 lg:text-[35px] lg:leading-[40px]">
                      {(() => {
                        const hasHomeTeam = item.kontingen_home;
                        const hasAwayTeam = item.kontingen_away;
                        const hasBothTeams = hasHomeTeam && hasAwayTeam;
                        const hasOnlyHomeTeam = hasHomeTeam && !hasAwayTeam;

                        if (hasBothTeams) {
                          return (
                            <div className="xs:gap-3 flex flex-row items-center gap-2">
                              {item.kontingen_home}{" "}
                              <span className="font-geologica-regular xs:text-[18px] text-[2.5vw] lg:text-[20px]">
                                vs
                              </span>{" "}
                              {item.kontingen_away}
                            </div>
                          );
                        }

                        if (hasOnlyHomeTeam) {
                          return item.kontingen_home;
                        }

                        return item.event;
                      })()}
                    </div>
                    <B4G className="xs:text-[12px] text-[2vw] lg:text-[16px]">{item.location}</B4G>
                  </div>

                  <div className="flex flex-col items-end">
                    {(() => {
                      const hasScore = item.score_home !== null && item.score_away !== null;
                      const hasWinners = item.juara_1 || item.juara_2 || item.juara_3;

                      if (hasScore && hasWinners) {
                        return (
                          <div className="flex flex-col items-end text-right">
                            <B3G className="text-red-300">Error: Data konflik</B3G>
                          </div>
                        );
                      }

                      if (hasScore) {
                        return (
                          <div className="flex">
                            <div className="font-komikazoom-regular xs:text-[18px] mx-auto flex flex-row gap-2 pr-1 text-[3.5vw] leading-[24px] lg:mt-0 lg:gap-4 lg:text-[30px]">
                              {item.score_home}{" "}
                              <span className="font-geologica-regular text-[14px] lg:text-[20px]">
                                vs
                              </span>{" "}
                              {item.score_away}
                            </div>
                          </div>
                        );
                      }

                      if (hasWinners) {
                        return (
                          <div className="flex flex-col items-end text-right">
                            <div className="hidden items-start text-left md:block">
                              {item.juara_1 && (
                                <div className="mb-2">
                                  <div className="font-geologica-regular xs:text-[10px] xs:leading-[15px] text-[1.5vw] md:text-[12px] lg:text-[15px] lg:leading-[20px]">
                                    Juara 1 {item.juara_1}
                                  </div>
                                </div>
                              )}
                              {item.juara_2 && (
                                <div className="mb-2">
                                  <div className="font-geologica-regular xs:text-[10px] xs:leading-[15px] text-[1.5vw] md:text-[12px] lg:text-[15px] lg:leading-[20px]">
                                    Juara 2 {item.juara_2}
                                  </div>
                                </div>
                              )}
                              {item.juara_3 && (
                                <div>
                                  <div className="font-geologica-regular xs:text-[10px] xs:leading-[15px] text-[1.5vw] md:text-[12px] lg:text-[15px] lg:leading-[20px]">
                                    Juara 3 {item.juara_3}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="block md:hidden">
                              {item.juara_1 && (
                                <div>
                                  <div className="font-geologica-regular xs:text-[14px] text-[2.5vw]">
                                    Juara 1 | {item.juara_1}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      }

                      return null;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          );
        })
      ) : loading ? (
        <div className="py-[1rem] text-center">
          <B1G className="text-[3vw] text-neutral-900 sm:text-[1rem] lg:text-[1.2rem]">
            Memuat jadwal...
          </B1G>
        </div>
      ) : error ? (
        <div className="py-[1rem] text-center">
          <B1G className="text-[3vw] text-red-400 sm:text-[1rem] lg:text-[1.2rem]">
            Error memuat jadwal. Silakan coba lagi.
          </B1G>
        </div>
      ) : (
        <div className="py-[1rem] text-center">
          <B1G className="text-[3vw] text-neutral-900 sm:text-[1.1rem] lg:text-[1.2rem]">
            Tidak ada jadwal untuk hari ini
          </B1G>
        </div>
      )}
    </div>
  );
};

CardJadwal.propTypes = {
  jadwalData: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.string,
      date: PropTypes.string,
      month: PropTypes.string,
      year: PropTypes.string,
      hour: PropTypes.string,
      kontingen_home: PropTypes.string,
      kontingen_away: PropTypes.string,
      location: PropTypes.string.isRequired,
      event: PropTypes.string.isRequired,
      lomba: PropTypes.string,
      score_home: PropTypes.number,
      score_away: PropTypes.number,
      juara_1: PropTypes.string,
      juara_2: PropTypes.string,
      juara_3: PropTypes.string,
      image: PropTypes.string.isRequired,
    }),
  ),
  basePath: PropTypes.string,
  filterDay: PropTypes.string,
  filterDate: PropTypes.string,
  filterMonth: PropTypes.string,
  filterYear: PropTypes.string,
  filterEvent: PropTypes.string,
};

export default CardJadwal;
