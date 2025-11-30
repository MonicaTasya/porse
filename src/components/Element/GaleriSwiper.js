"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const GaleriSwiper = () => {
  const swiperRef = useRef(null);

  const handleMouseEnter = () => {
    if (swiperRef.current?.swiper?.autoplay) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperRef.current?.swiper?.autoplay) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  const galeriImages = [
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-1.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-2.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-3.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-4.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-5.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-6.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-7.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-8.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-9.webp",
    "/2025/porsenigama/assets/beranda/galeri/galeri-24-10.webp",
  ];

  return (
    <div
      className="relative h-[78.8vw] flex-shrink-0 md:h-auto md:w-75 lg:w-96"
      data-aos="flip-right"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Card 1 - Paling belakang (neutral-300) dengan rotate(1.945deg) */}
      <div
        className="absolute inset-0 h-full w-full border-[6px] bg-neutral-300"
        style={{
          transform: "rotate(1.945deg)",
          zIndex: 1,
        }}
      ></div>

      {/* Card 2 - Tengah (neutral-200) dengan rotate(-1.558deg) */}
      <div
        className="absolute inset-0 h-full w-full border-[6px] bg-neutral-200"
        style={{
          transform: "rotate(-1.558deg)",
          zIndex: 2,
        }}
      ></div>

      {/* Card 3 - Paling depan (konten utama) */}
      <div className="absolute inset-0 z-10 flex h-full w-full flex-col overflow-hidden border-[6px] border-neutral-100 bg-neutral-100">
        {/* Swiper Gallery */}
        <div className="relative h-full w-full">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            className="h-full w-full"
          >
            {galeriImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-full w-full">
                  <Image
                    src={image}
                    alt={`Galeri ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />

                  {/* Linear Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Footer - Floating */}
          <div
            className="absolute right-0 bottom-0 left-0 z-20 flex h-full items-end bg-no-repeat p-2"
            style={{
              backgroundImage:
                "url('/2025/porsenigama/assets/beranda/galeri/splash-galeri.svg'), url('/2025/porsenigama/assets/beranda/galeri/fotografer-porsenigama.svg')",
              backgroundPosition: "0% 0%, 100% 0%",
              backgroundSize: "33%, 40%",
            }}
          >
            <div className="flex w-full items-center justify-between">
              <h3
                className="font-komikazoom-regular text-white drop-shadow-lg"
                style={{ fontSize: "clamp(16px, 2vw, 24px)" }}
              >
                PORSENIGAMA 2024
              </h3>

              <div className="flex gap-2">
                <button
                  onClick={() => swiperRef.current?.swiper.slidePrev()}
                  className="flex h-10 w-10 items-center justify-center text-white hover:text-neutral-600"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => swiperRef.current?.swiper.slideNext()}
                  className="flex h-10 w-10 items-center justify-center text-white hover:text-neutral-600"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaleriSwiper;
