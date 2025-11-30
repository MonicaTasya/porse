"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Layout/Button";
import fetchStrapi from "@/utils/helpers/fetchStrapi";
import { H7K, B1G, B2G, B3G, B4G } from "../Typography";
import PropTypes from "prop-types";

function useIsMobile() {
  // Initialize with proper check
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 1024;
  });

  useEffect(() => {
    // Debounce resize handler to prevent performance issues
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 1024);
      }, 150); // 150ms debounce
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return isMobile;
}

const Jadwal = ({ className = "" }) => {
  const isMobile = useIsMobile();
  const [jadwalData, setJadwalData] = useState([]);

  useEffect(() => {
    const Bulan = {
      januari: 0,
      februari: 1,
      maret: 2,
      april: 3,
      mei: 4,
      juni: 5,
      juli: 6,
      agustus: 7,
      september: 8,
      oktober: 9,
      november: 10,
      desember: 11,
    };

    function parseJadwal(item) {
      const date = parseInt(item.date, 10);
      const month = Bulan[item.month.toLowerCase()];
      const year = parseInt(item.year, 10);
      const [hour, menit] = item.hour.split(":").map(Number);

      return new Date(year, month, date, hour, menit);
    }
    const fetchData = async () => {
      try {
        const data = await fetchStrapi("psg-jadwals");
        if (!Array.isArray(data) || data.length === 0) {
          setJadwalData([]);
          return;
        }

        // Transform data to extract attributes (Strapi v4 format)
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
          };
        });

        // Get today's date at 00:00:00
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Filter only today's events
        const todayEvents = transformedData.filter((item) => {
          const eventDate = parseJadwal(item);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate.getTime() === today.getTime();
        });

        // Sort by time (hour)
        const sorted = todayEvents.sort((a, b) => parseJadwal(a) - parseJadwal(b));

        // Take only first 5 events
        const result = sorted.slice(0, 5);

        setJadwalData(result);
      } catch (error) {
        console.error("Error fetching jadwal data:", error);
        setJadwalData([]);
      }
    };
    fetchData();
  }, []);

  return (
    <div
      className={`text-neutral-1000 shadow-offset-purple w-full self-start border border-neutral-300 bg-neutral-100 bg-no-repeat p-[1vw] ${className}`}
    >
      <div className="flex flex-row justify-between py-2">
        <H7K className="font-komikazoom-regular flex items-center">Jadwal Terdekat</H7K>
        <Link href={"/jadwal"}>
          <Button
            variant="purple"
            className="xs:text-base hover:none mr-2 sm:text-[2vw] md:text-[0.9rem]"
          >
            <span>Lihat Semuanya</span>
            <ArrowUpRight className="xs:h-[24px] xs:w-[24px] h-[4vw] w-[4vw]" />
          </Button>
        </Link>
      </div>
      {jadwalData.length == 0 ? (
        <div className="flex items-center justify-center py-8">
          <B2G className="text-neutral-600">Belum ada Jadwal Terdekat</B2G>
        </div>
      ) : isMobile ? (
        <table className="table-fixed border-collapse">
          <colgroup>
            <col className="w-[35vw]" />
            <col className="w-[30vw]" />
            <col className="w-[35vw]" />
          </colgroup>

          <tbody>
            <tr className="font-bold">
              <td>
                <B4G className="px-2">Waktu</B4G>
              </td>
              <td>
                <B4G>Cabang Lomba</B4G>
              </td>
              <td>
                <B4G>Pertandingan</B4G>
              </td>
            </tr>
            {jadwalData.map((item, index) => (
              <tr key={index} className="even:bg-bright-yellow-100 odd:bg-neutral-100">
                <td className="px-2">
                  <B3G>{item.hour}</B3G>
                  <B4G>
                    {item.date} {item.month} {item.year}
                  </B4G>
                </td>
                <td>
                  <B3G>{item.event}</B3G>
                </td>
                <td>
                  <B3G>
                    {item.kontingen_away
                      ? `${item.kontingen_home} vs ${item.kontingen_away}`
                      : item.kontingen_home}
                  </B3G>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <table className="h-fit table-fixed border-collapse">
          <colgroup>
            <col className="w-[25vw]" />
            <col className="w-[5vw]" />
            <col className="w-[20vw]" />
            <col className="w-[25vw]" />
            <col className="w-[25vw]" />
          </colgroup>

          <tbody>
            <tr>
              <td className="p-2">
                <B3G>Tanggal</B3G>
              </td>
              <td className="py-2">
                <B3G>Waktu</B3G>
              </td>
              <td className="py-2">
                <B3G>Cabang Lomba</B3G>
              </td>
              <td className="py-2">
                <B3G>Pertandingan</B3G>
              </td>
              <td className="py-2">
                <B3G>Lokasi</B3G>
              </td>
            </tr>
            {jadwalData.map((item, index) => (
              <tr key={index} className="even:bg-bright-yellow-100 odd:bg-neutral-100">
                <td className="p-2">
                  <B1G>
                    {item.date} {item.month} {item.year}
                  </B1G>
                </td>
                <td className="py-2">
                  <B1G>{item.hour}</B1G>
                </td>
                <td className="py-2">
                  <B1G>{item.event}</B1G>
                </td>
                <td className="py-2">
                  <B1G>
                    {item.kontingen_away
                      ? `${item.kontingen_home} vs ${item.kontingen_away}`
                      : item.kontingen_home}
                  </B1G>
                </td>
                <td className="hidden lg:table-cell lg:align-middle">
                  <B1G>{item.location}</B1G>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

Jadwal.propTypes = {
  className: PropTypes.string,
};
export default Jadwal;
