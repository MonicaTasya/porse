import GaleriSwiper from "@/components/Element/GaleriSwiper";
import KontingenCaborGameaCard from "@/components/Element/KontingenCaborGameaCard";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import React from "react";
import Image from "next/image";

const KontingenCaborGame = () => {
  return (
    <DefaultLayout
      className="bg-light-blue-900 bg-no-repeat"
      style={{
        backgroundImage:
          "url('/2025/porsenigama/assets/beranda/galeri/kartu-remi.webp'), url('/2025/porsenigama/assets/beranda/galeri/hexagonal.webp')",
        backgroundPosition: "0% 0%, 100% 90%",
        backgroundSize: "9%, 18%",
      }}
    >
      <div className="flex flex-col gap-9 md:flex-row md:gap-6">
        <div data-aos="fade-right" className="flex w-full flex-col gap-9 md:gap-6">
          <KontingenCaborGameaCard type="kontingen" />
          <KontingenCaborGameaCard type="cabangLomba" />
          <KontingenCaborGameaCard type="permainan" />
        </div>

        <GaleriSwiper />
      </div>
    </DefaultLayout>
  );
};

export default KontingenCaborGame;
