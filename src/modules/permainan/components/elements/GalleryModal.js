"use client";

import { useEffect } from "react";
import Image from "next/image";
import PropTypes from "prop-types";
import { X } from "lucide-react";

const GalleryModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const powerUps = [
    {
      id: "energy",
      name: "Energy Drink",
      description: "biar pada main minigamesnya aya",
      image: `${basePath}/assets/permainan/ui/energy-1.webp`,
      type: "Elemen Utama",
      effect: "Sumber energi untuk Porchi berlari",
    },
    {
      id: "arrow",
      name: "Panah",
      description: "hancur dah semua rintangan make ini",
      image: `${basePath}/assets/permainan/collectibles/panah.webp`,
      type: "Elemen Pembantu Porchi",
      effect: "Menghancurkan rintangan di depan",
    },
    {
      id: "brush",
      name: "Kuas",
      description: "Kuas seni yang kegedean",
      image: `${basePath}/assets/permainan/collectibles/brush.webp`,
      type: "Elemen Pembantu Porchi",
      effect: "Menarik semua Obor secara otomatis",
    },
    {
      id: "mic",
      name: "Mic",
      description: "Mikrofon pelunas hutang",
      image: `${basePath}/assets/permainan/collectibles/mic.webp`,
      type: "Elemen Pembantu Porchi",
      effect: "Memberi lompatan ekstra tinggi",
    },
    {
      id: "obor",
      name: "Obor",
      description:
        "Obor yang memberikan penerangan dalam meriahnya pukulan di Final Basket Teknik vs FEB",
      image: `${basePath}/assets/permainan/collectibles/obor.webp`,
      type: "Elemen Utama",
      effect: "Poin utama yang harus dikumpulkan",
    },
    {
      id: "racket",
      name: "Raket",
      description: "Raket olahraga yang ga tau buat apa",
      image: `${basePath}/assets/permainan/collectibles/racket.webp`,
      type: "Elemen Pembantu Porchi",
      effect: "Menggandakan jumlah Obor yang diperoleh",
    },
    {
      id: "net",
      name: "Net Tenis",
      description: "Hanya bisa dilewati dengan lompatan tinggi",
      image: `${basePath}/assets/permainan/obstacles/net.webp`,
      type: "Elemen Rintangan",
      effect: "Hanya bisa dilewati dengan lompatan tinggi",
    },
    {
      id: "canvas",
      name: "Canvas Berkaki",
      description: "Hanya bisa dilewati dengan lompatan tinggi",
      image: `${basePath}/assets/permainan/obstacles/canvas.webp`,
      type: "Elemen Rintangan",
      effect: "Hanya bisa dilewati dengan merunduk",
    },
    {
      id: "gawang",
      name: "Gawang Lari",
      description: "Hanya bisa dilewati dengan lompatan tinggi",
      image: `${basePath}/assets/permainan/obstacles/gawang.webp`,
      type: "Elemen Rintangan",
      effect: "Bisa dilewati dengan lompat tinggi atau merunduk",
    },
    {
      id: "batu",
      name: "Batu",
      description: "Hanya bisa dilewati dengan lompatan tinggi",
      image: `${basePath}/assets/permainan/obstacles/batu.webp`,
      type: "Elemen Rintangan",
      effect: "Harus dilompati, bisa membuat Porchi tertinggal",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] max-w-md overflow-hidden bg-white shadow-xl">
        {/* Header */}
        <div className="flex w-full flex-col items-center justify-between gap-6 border-b p-4">
          <div className="flex w-full flex-row items-center justify-between">
            <h2 className="font-komikazoom-regular text-2xl font-bold tracking-wider text-gray-800">
              Koleksi Gelora Juara
            </h2>
            <button
              onClick={onClose}
              className="bg-opacity-20 hover:bg-opacity-30 hover:bg-purple-1000 cursor-pointer rounded-lg bg-purple-600 p-2 text-white transition-colors"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="max-h-[70vh] overflow-y-auto pr-5 pb-5">
            <div className="grid grid-cols-1 gap-6">
              {["Elemen Utama", "Elemen Pembantu Porchi", "Elemen Rintangan"].map((type) => (
                <div key={type}>
                  <h2 className="font-komikazoom-regular text-left text-[20px] font-bold tracking-wider text-gray-800">
                    {type}
                  </h2>

                  {powerUps
                    .filter((item) => item.type === type)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="shadow-offset-purple flex flex-row border-[1.5px] bg-white"
                      >
                        <div className="bg-bright-yellow-100 p-4">
                          <div className="relative h-20 w-20">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-contain"
                              sizes="60px"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col items-start justify-start gap-2 p-4">
                          <h3 className="font-komikazoom-regular text-left text-[20px] font-bold tracking-wider text-gray-800">
                            {item.name}
                          </h3>
                          <div>
                            <span className="text-[14px] font-semibold text-purple-600">
                              {item.effect}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

GalleryModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default GalleryModal;
