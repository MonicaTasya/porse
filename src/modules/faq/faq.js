"use client";

import { useState, useMemo, useEffect } from "react";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Image from "next/image";
import { H3K, H4K, H5K, H7G, B2G, B1G } from "@/components/Element/Typography";
import { faqData, faqCategories } from "@/utils/data/faqData";
import { cn } from "@/utils/helpers/cn";
import { Search, HelpCircle } from "lucide-react";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import FaqItem from "@/components/Element/faq/FaqItem";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return isMobile;
};

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("semua");

  const filteredData = useMemo(() => {
    return faqData.filter((item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === "semua" || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const groupedData = useMemo(() => {
    const grouped = {};
    filteredData.forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });
    return grouped;
  }, [filteredData]);

  const isMobile = useIsMobile();
  const CategoryTitleComponent = isMobile ? B1G : H7G;
  const FilterLists = isMobile ? B2G : B1G;
  const SearchBarPlaceholder = isMobile ? B2G : B1G;
  const TitlePage = isMobile ? H5K : H4K;

  return (
    <DefaultLayout
      className="relative overflow-hidden bg-neutral-100"
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-20 right-[-1rem] w-auto md:right-0 lg:top-30"
            src="/2025/porsenigama/assets/faq/petir-kanan.svg"
            alt="petir kanan"
            width={300}
            height={1600}
            priority
            style={{
              height: "330vh",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
          <Image
            className="pointer-events-none absolute top-20 left-[-1rem] w-auto md:top-20 md:left-0 lg:top-30"
            src="/2025/porsenigama/assets/faq/petir-kiri.svg"
            alt="petir kiri"
            width={300}
            height={1600}
            style={{
              height: "330vh",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
          <Image
            className="pointer-events-none absolute bottom-[-1rem] left-1/2 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/faq/gor-ungu.webp"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <NavbarResolver />
      <div className="relative z-10 mb-[5rem] min-h-[40rem] space-y-4 border-1 border-neutral-300 bg-neutral-100 p-4 shadow-[5px_5px_0_0_theme(colors.purple.500)] md:p-8 md:shadow-[10px_10px_0_0_theme(colors.purple.500)]">
        <div className="text-left">
          <TitlePage className="text-neutral-1000">PERTANYAAN UMUM</TitlePage>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="lg:max-h-sm relative w-full lg:max-w-sm">
            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-neutral-600 md:h-5 md:w-5" />
            <SearchBarPlaceholder>
              <input
                type="text"
                placeholder="Cari Pertanyaan"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-neutral-1000 w-full rounded-lg border border-purple-600 py-2 pr-10 pl-10 placeholder:text-neutral-400 focus:border-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none md:py-3 md:pl-11"
              />
              <HelpCircle className="absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-gray-400 md:h-5 md:w-5" />
            </SearchBarPlaceholder>
          </div>

          <div className="w-full lg:flex-1">
            <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-x-visible lg:pb-0">
              <button
                onClick={() => setSelectedCategory("semua")}
                className={cn(
                  "flex-shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300",
                  selectedCategory === "semua"
                    ? "bg-purple-700 text-white"
                    : "bg-purple-200 text-purple-800 hover:bg-purple-300",
                )}
              >
                <FilterLists>Semua</FilterLists>
              </button>
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "flex-shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300",
                    selectedCategory === category.id
                      ? "bg-purple-700 text-white"
                      : "bg-purple-200 text-purple-800 hover:bg-purple-300",
                  )}
                >
                  <FilterLists>{category.label}</FilterLists>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-neutral-1000 w-full border-t"></div>

        <div className="mt-8 space-y-6">
          {Object.keys(groupedData).length === 0 ? (
            <div className="py-25 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gray-200">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <H3K className="text-neutral-600">Pertanyaan tidak ditemukan</H3K>
            </div>
          ) : (
            Object.entries(groupedData).map(([categoryId, items]) => {
              const category = faqCategories.find((cat) => cat.id === categoryId);
              const categoryLabel = category?.label || categoryId;

              return (
                <div key={categoryId}>
                  <CategoryTitleComponent className="text-neutral-1000 pb-2">
                    {categoryLabel}
                  </CategoryTitleComponent>

                  <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
                    <div className="flex flex-1 flex-col gap-4">
                      {items
                        .filter((_, index) => index % 2 === 0)
                        .map((item) => (
                          <FaqItem key={item.id} question={item.question} answer={item.answer} />
                        ))}
                    </div>
                    <div className="flex flex-1 flex-col gap-4">
                      {items
                        .filter((_, index) => index % 2 === 1)
                        .map((item) => (
                          <FaqItem key={item.id} question={item.question} answer={item.answer} />
                        ))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default FAQ;
