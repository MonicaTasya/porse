"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useEffect } from "react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { H7G, B1G, B2G, B3G, B4G } from "../Typography";
import PropTypes from "prop-types";
import fetchStrapi from "@/utils/helpers/fetchStrapi";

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

const Hasil = ({ className = "" }) => {
  const isMobile = useIsMobile();
  const [hasilData, setHasilData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchStrapi("psg-hasil-lombas");
        if (!Array.isArray(data) || data.length === 0) {
          setHasilData([]);
          return;
        }

        // Transform data to extract attributes (Strapi v4 format)
        const transformedData = data.map((item) => {
          const attributes = item.attributes || item;
          return {
            lomba: attributes.lomba,
            date: attributes.date,
            month: attributes.month,
            hour: attributes.hour,
            juara1: attributes.juara1,
            juara2: attributes.juara2,
            juara3: attributes.juara3,
          };
        });

        setHasilData(transformedData);
      } catch (error) {
        console.error("Error fetching hasil data:", error);
        setHasilData([]);
      }
    };

    fetchData();
  }, []);
  return (
    //Hasil terbaru
    <div className={`z-20 flex flex-col ${className}`}>
      <B1G className="font-geologica-regular text-neutral-1000">Hasil Terbaru</B1G>
      <div>
        {isMobile ? (
          <Swiper
            className="!overflow-visible"
            slidesPerView={1.3}
            spaceBetween={30}
            centeredSlides={false}
            grabCursor={true}
            pagination={{
              clickable: true,
              el: ".custom-swiper-pagination", // custom pagination element
            }}
            modules={[Pagination]}
          >
            {hasilData.length === 0 ? (
              <SwiperSlide>
                <div className="shadow-offset-purple mt-3 bg-purple-900 p-[5vw] text-neutral-100 md:p-[1.5vw]">
                  <div className="flex items-center justify-center py-8">
                    <B2G className="text-neutral-100">Belum ada Hasil Terbaru</B2G>
                  </div>
                </div>
              </SwiperSlide>
            ) : (
              hasilData.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="shadow-offset-purple bg-purple-900 p-[5vw] text-neutral-100 md:p-[1.5vw]">
                    <div className="flex flex-row items-center justify-between">
                      <B3G>{item.lomba}</B3G>
                      <B4G>
                        {item.date} {item.month}, {item.hour}
                      </B4G>
                    </div>
                    <hr className="my-2 border-t-2 border-neutral-100" />
                    <div className="flex flex-row justify-between">
                      <div className="flex flex-col">
                        <B4G className="xs:text-[0.9rem]">Juara 1</B4G>
                        <B1G className="font-bold uppercase">{item.juara1}</B1G>
                      </div>
                      <div className="flex flex-col justify-center">
                        <B4G className="xs:text-[0.9rem] flex gap-[2vw]">
                          Juara 2 <span className="uppercase">{item.juara2}</span>
                        </B4G>
                        <B4G className="xs:text-[0.9rem] flex gap-[2vw]">
                          Juara 3 <span className="uppercase">{item.juara3}</span>
                        </B4G>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))
            )}
            {/* Custom pagination below the box */}
            <div className="custom-swiper-pagination mt-[4vw] flex justify-center sm:mt-[2vw]" />
          </Swiper>
        ) : hasilData.length === 0 ? (
          <div className="shadow-offset-purple mt-4 bg-purple-900 p-[1.5vw] text-neutral-100 2xl:p-[1vw]">
            <div className="flex items-center justify-center py-8">
              <B2G className="text-neutral-100">Belum ada Hasil Terbaru</B2G>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {hasilData.map((item, index) => (
              <div
                key={index}
                className="shadow-offset-purple bg-purple-900 p-[1.5vw] text-neutral-100 2xl:p-[1vw]"
              >
                <div className="flex flex-row items-center justify-between">
                  <B2G>{item.lomba}</B2G>
                  <B3G>
                    {item.date} {item.month}, {item.hour}
                  </B3G>
                </div>
                <hr className="my-2 border-t-2 border-neutral-100" />
                <div className="flex flex-row justify-between">
                  <div className="flex flex-col">
                    <B3G>Juara 1</B3G>
                    <B1G className="font-bold uppercase">{item.juara1}</B1G>
                  </div>
                  <div className="flex flex-col justify-center">
                    <B3G className="flex gap-[1vw] uppercase">
                      Juara 2 <span>{item.juara2}</span>
                    </B3G>
                    <B3G className="flex gap-[1vw] uppercase">
                      Juara 3 <span>{item.juara3}</span>
                    </B3G>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Swiper pagination color override */}
      <style>{`
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background: #697586 !important;
        }
      `}</style>
    </div>
  );
};

Hasil.propTypes = {
  className: PropTypes.string,
};
export default Hasil;
