"use client";

import { useState, useMemo } from "react";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Image from "next/image";
import CardCabangLomba from "@/components/Element/cabang-lomba/CardCabangLomba";
import { H3K } from "@/components/Element/Typography";
import { cabangLombaData, filterOptions } from "@/utils/data/cabangLombaData";
import { cn } from "@/utils/helpers/cn";
import { Button } from "@/components/Layout/Button";
import { Search, ImageOff } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import "swiper/css";

const CabangLomba = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("semua");

  const filteredData = useMemo(() => {
    return cabangLombaData.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === "semua" || item.type === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, activeFilter]);

  return (
    <DefaultLayout
      className="relative overflow-hidden bg-neutral-100"
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-0 right-[-7rem] w-auto"
            src="/2025/porsenigama/assets/cabang-lomba/petir-kanan.webp"
            alt="petir kanan"
            width={300}
            height={1000}
            priority
          />
          <Image
            className="pointer-events-none absolute top-0 left-[-7rem] w-auto"
            src="/2025/porsenigama/assets/cabang-lomba/petir-kiri.webp"
            alt="petir kiri"
            width={300}
            height={1000}
          />
          <Image
            className="pointer-events-none absolute bottom-[-1.5rem] left-1/2 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/cabang-lomba/gor-pancas.webp"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <NavbarResolver />
      <div className="shadow-offset-blue relative z-10 mb-[5rem] min-h-[40rem] w-full space-y-4 border-2 border-neutral-300 bg-neutral-100 p-4 md:p-8">
        {/* Header */}
        <div className="text-left">
          <H3K className="text-[2.2rem] text-gray-800 md:text-[2.5rem] lg:text-[3rem]">
            CABANG LOMBA
          </H3K>
        </div>

        {/* Search and Filter */}
        <div className="flex w-full flex-col justify-start gap-4 space-y-4 md:flex-row md:space-y-0">
          {/* Search Bar */}
          <div className="relative my-auto flex items-center justify-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex h-full items-center pl-4">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Nama Cabang Lomba"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="xs:min-w-[20rem] w-full rounded-[0.6rem] border border-gray-300 bg-white py-3 pr-4 pl-12 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Filter Buttons */}
          <div className="my-auto block w-full overflow-hidden">
            <Swiper slidesPerView={"auto"} spaceBetween={12} className="py-2">
              {filterOptions.map((option) => (
                <SwiperSlide key={option.value} style={{ width: "auto" }}>
                  <Button
                    size="sm"
                    variant={activeFilter === option.value ? "blue" : ""}
                    onClick={() => setActiveFilter(option.value)}
                    className={cn(
                      "w-auto rounded-[0.6rem] px-4 py-2 text-sm font-medium transition-colors duration-300",
                      activeFilter === option.value
                        ? ""
                        : "bg-light-blue-200 border border-neutral-200 text-neutral-950 hover:text-neutral-100",
                    )}
                  >
                    {option.label}
                  </Button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <hr className="my-3 mb-8 border-t-2 border-neutral-900/80" />

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((item, index) => (
            <CardCabangLomba
              key={item.id}
              title={item.title}
              description={item.description}
              type={item.type}
              image={item.image}
              slug={item.slug}
              index={index}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredData.length === 0 && (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gray-200">
              <ImageOff className="h-12 w-12 text-gray-400" />
            </div>
            <H3K className="text-gray-600">Tidak ada cabang lomba ditemukan</H3K>
            <p className="mt-2 text-gray-500">Coba ubah kata kunci pencarian atau filter</p>
          </div>
        )}
      </div>
    </DefaultLayout>
  );
};

export default CabangLomba;
