"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import { Button } from "@/components/Layout/Button";
import { ArrowUpRight, X, ImageOff } from "lucide-react";
import { H6K, B2G, H3K } from "@/components/Element/Typography";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import { galeriData } from "./galeriData";
import { Modal } from "@/components/Element/Modal";
import { cn } from "@/utils/helpers/cn";
import { Swiper, SwiperSlide } from "swiper/react";
import fetchStrapi from "@/utils/helpers/fetchStrapi";
import "swiper/css";

export default function Galeri() {
  const [selectedMinggu, setSelectedMinggu] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [galeriImages, setGaleriImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showPopup ? "hidden" : "auto";
  }, [showPopup]);

  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 9;

  const selectedData = galeriData.find((item) => item.week === selectedMinggu);

  // Fetch images from Strapi when week changes
  useEffect(() => {
    const fetchGaleriImages = async () => {
      if (!selectedData) {
        setGaleriImages([]);
        return;
      }

      setLoading(true);
      try {
        const data = await fetchStrapi(
          `psg-galeris?filters[week][$eq]=${selectedData.folder}&populate=*`,
        );

        // Extract image data from Strapi response
        const allImages = [];

        data.forEach((item) => {
          // Get the Strapi URL (with fallback)
          const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "https://pionir.ugm.ac.id/strapi";

          // Handle image field - check if it's an array or single object
          if (item.image) {
            // If image is an array (multiple images)
            if (Array.isArray(item.image)) {
              item.image.forEach((imageData, index) => {
                const imageUrl = imageData?.url ? `${strapiUrl}${imageData.url}` : null;

                if (imageUrl) {
                  allImages.push({
                    id: `${item.id}-${index}`,
                    url: imageUrl,
                    alt: imageData?.alternativeText || imageData?.name || `Foto ${index + 1}`,
                    week: item.week,
                  });
                }
              });
            } else {
              // If image is a single object
              const imageData = item.image;
              const imageUrl = imageData?.url ? `${strapiUrl}${imageData.url}` : null;

              if (imageUrl) {
                allImages.push({
                  id: `${item.id}-single`,
                  url: imageUrl,
                  alt: imageData?.alternativeText || imageData?.name || `Foto ${item.id}`,
                  week: item.week,
                });
              }
            }
          }

          // Handle multiple images field (if exists separately)
          if (item.images && Array.isArray(item.images)) {
            item.images.forEach((imageData, index) => {
              const imageUrl = imageData?.url ? `${strapiUrl}${imageData.url}` : null;

              if (imageUrl) {
                allImages.push({
                  id: `${item.id}-images-${index}`,
                  url: imageUrl,
                  alt: imageData?.alternativeText || imageData?.name || `Foto ${item.id}-${index}`,
                  week: item.week,
                });
              }
            });
          }
        });

        setGaleriImages(allImages);
      } catch (error) {
        console.error("Error fetching galeri images:", error);
        setGaleriImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGaleriImages();
  }, [selectedMinggu, selectedData]);

  const totalPages = Math.ceil(galeriImages.length / imagesPerPage);
  const startIndex = (currentPage - 1) * imagesPerPage;
  const currentPhotos = galeriImages.slice(startIndex, startIndex + imagesPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedMinggu]);

  return (
    <DefaultLayout
      className="relative z-10 overflow-hidden bg-neutral-100"
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-0 right-0 w-auto"
            src="/2025/porsenigama/assets/faq/petir-kanan.svg"
            alt="petir kanan"
            width={300}
            height={1000}
          />
          <Image
            className="pointer-events-none absolute top-0 left-0 w-auto"
            src="/2025/porsenigama/assets/faq/petir-kiri.svg"
            alt="petir kiri"
            width={300}
            height={1000}
          />
          <Image
            className="pointer-events-none absolute bottom-[-0.4rem] left-1/2 z-20 mt-[5vw] w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/jadwal/gor-ungu.webp"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
          <Image
            className="absolute top-[7vw] right-[1vw] hidden w-[15vw] xl:block 2xl:right-[7vw]"
            src="/2025/porsenigama/assets/galeri/decoration/kameramen1.svg"
            alt="kameramen atas"
            width={1000}
            height={1000}
          />
          <Image
            className="absolute bottom-[5vw] left-[-4vw] hidden w-[18vw] xl:block 2xl:left-[4vw]"
            src="/2025/porsenigama/assets/galeri/decoration/kameramen2.svg"
            alt="kameramen bawah"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <NavbarResolver />
      <div className="shadow-offset-purple z-50 mb-[10vw] border-2 border-neutral-300 bg-neutral-100 p-[3vw] sm:p-[1.5rem] lg:mb-[8vw] xl:mb-[5rem]">
        <H6K className="text-neutral-1000 pt-[0.8rem] text-[28px] leading-[40px] md:text-[34px] md:leading-[51px]">
          Galeri Porsenigama
        </H6K>
        <div className="my-auto block w-full overflow-hidden py-[0.8rem]">
          <Swiper
            slidesPerView={"auto"}
            spaceBetween={12}
            breakpoints={{
              640: { spaceBetween: 15 },
            }}
            className="py-2"
          >
            {galeriData.map((item) => (
              <SwiperSlide key={item.week} style={{ width: "auto" }}>
                <Button
                  variant={selectedMinggu === item.week ? "purple" : ""}
                  className={cn(
                    "min-w-[8rem] rounded-[0.6rem] px-4 py-2",
                    selectedMinggu === item.week
                      ? "bg-purple-700"
                      : "text-neutral-1000 border-purple-100 bg-purple-200 hover:text-neutral-100",
                  )}
                  onClick={() => setSelectedMinggu(item.week)}
                >
                  <B2G className="md:text-[16px] md:leading-[24px]">{item.label}</B2G>
                </Button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <hr className="border-t-2 border-neutral-800 py-[0.6rem] sm:py-[0.8rem]" />

        {/* Loading State */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-200 md:h-24 md:w-24">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-400 border-t-transparent md:h-12 md:w-12"></div>
            </div>
            <H3K className="text-[1.5rem] text-gray-600 md:text-[2.5rem]">Memuat foto...</H3K>
          </div>
        ) : !selectedData || galeriImages.length === 0 ? (
          // Empty State
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-200 md:h-24 md:w-24">
              <ImageOff className="h-10 w-10 text-purple-400 md:h-12 md:w-12" />
            </div>
            <H3K className="text-[1.5rem] text-gray-600 md:text-[2.5rem]">
              Belum ada foto tersedia
            </H3K>
          </div>
        ) : (
          <div className="xs:grid-cols-2 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {currentPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative flex cursor-pointer justify-center transition-all hover:scale-105"
              >
                <Button
                  onClick={() => {
                    setSelectedImage(photo.url);
                    setShowPopup(true);
                  }}
                  className="absolute top-[2vw] right-[2vw] z-50 p-1 sm:top-[1vw] sm:right-[1vw]"
                  variant="purple"
                  size="sm"
                >
                  <ArrowUpRight />
                </Button>
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  width={1000}
                  height={1000}
                  className="h-full w-full object-cover object-center transition-all hover:rounded-xl"
                  onClick={() => {
                    setSelectedImage(photo.url);
                    setShowPopup(true);
                  }}
                />
              </div>
            ))}
          </div>
        )}

        <Modal className="!px-6 !pt-3 !pb-6" isOpen={showPopup} onClose={() => setShowPopup(false)}>
          <div className="mb-2 flex justify-end">
            <button className="cursor-pointer" onClick={() => setShowPopup(false)}>
              <X className="text-neutral-1000 h-auto w-[1.5rem] sm:w-[2.2rem]" />
            </button>
          </div>
          <Image
            src={selectedImage}
            width={800}
            height={800}
            alt="popup"
            className="h-full w-full rounded-lg object-cover object-center"
          />
        </Modal>

        {/* Pagination - Only show if there are images and multiple pages */}
        {!loading && galeriImages.length > 0 && totalPages > 1 && (
          <div className="mt-[1.2rem] flex flex-row justify-end gap-[0.8rem]">
            {Array.from({ length: totalPages }).map((_, i) => (
              <Button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                variant="purple"
                className={
                  currentPage === i + 1
                    ? "bg-purple-700"
                    : "text-neutral-1000 border-purple-100 bg-purple-200 hover:text-neutral-100"
                }
              >
                {i + 1}
              </Button>
            ))}
          </div>
        )}
      </div>
    </DefaultLayout>
  );
}
