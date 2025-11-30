"use client";

import { useState, useMemo, useEffect } from "react";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Image from "next/image";
import { H3K } from "@/components/Element/Typography";
import { kontingenData } from "@/utils/data/kontingenData";
import { cn } from "@/utils/helpers/cn";
import { Search, ImageOff } from "lucide-react";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import CardKontingen from "@/components/Element/kontingen/CardKontingen";
import "swiper/css";

const Kontingen = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    return kontingenData.filter((item) => {
      const matchesSearchTitle = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSearchDescription = item.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesSearchTitle || matchesSearchDescription;
    });
  }, [searchTerm]);

  // restore scroll position when returning from detail pages
  useEffect(() => {
    try {
      const y = typeof window !== "undefined" ? sessionStorage.getItem("kontingen-scroll") : null;
      if (y) {
        const n = parseInt(y, 10) || 0;
        window.scrollTo({ top: n, left: 0 });
        sessionStorage.removeItem("kontingen-scroll");
      }
    } catch (e) {}
  }, []);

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
      <div className="shadow-offset-blue bg-light-blue-900 relative z-10 mb-[5rem] min-h-[40rem] w-full space-y-4 p-4 text-neutral-100 md:p-8">
        {/* Header */}
        <div className="text-left">
          <H3K className="text-[2.2rem] md:text-[2.5rem] lg:text-[3rem]">KONTINGEN</H3K>
        </div>

        {/* Search and Description */}
        <div className="flex w-full flex-col justify-start gap-4 space-y-4 md:flex-row md:gap-8 md:space-y-0">
          <p className="max-w-4xl">
            Kontingen adalah perwakilan tiap fakultas/sekolah di Porsenigama yang mencakup jadwal,
            medali, dan dukungan supporter.
          </p>
          {/* Search Bar */}
          <div className="relative my-auto flex items-center justify-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex h-full items-center pl-4">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Nama Kontingen"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-[0.6rem] border border-gray-300 bg-white py-3 pr-4 pl-12 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none sm:min-w-[20rem] lg:min-w-[30rem]"
            />
          </div>
        </div>
        <hr className="my-3 mb-8 border-t-2 border-neutral-100/80" />

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((item, index) => (
            <CardKontingen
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
            <H3K className="text-neutral-100">Tidak ada cabang lomba ditemukan</H3K>
            <p className="mt-2 text-neutral-200">Coba ubah kata kunci pencarian atau filter</p>
          </div>
        )}
      </div>
    </DefaultLayout>
  );
};

export default Kontingen;
