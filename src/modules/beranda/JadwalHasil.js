import Image from "next/image";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Jadwal from "@/components/Element/beranda/Jadwal";
import Hasil from "@/components/Element/beranda/Hasil";

const JadwalHasil = () => {
  return (
    <DefaultLayout
      decoration={
        <>
          <Image
            src="/2025/porsenigama/assets/beranda/jadwal/bintangbola.svg"
            alt="bintang bola"
            width={200}
            height={200}
            className="absolute hidden w-full object-cover lg:block"
            priority
          />
          <div className="flex justify-center">
            <Image
              src="/2025/porsenigama/assets/beranda/jadwal/penyanyi.svg"
              alt="penyanyi"
              width={200}
              height={200}
              className="absolute bottom-[2vw] left-0 h-auto w-[8vw]"
            />
            <Image
              src="/2025/porsenigama/assets/beranda/jadwal/band.webp"
              alt="band"
              width={200}
              height={200}
              className="absolute bottom-0 h-auto w-[13vw]"
            />
            <Image
              src="/2025/porsenigama/assets/beranda/jadwal/taekwondo.svg"
              alt="taekwondo"
              width={200}
              height={200}
              className="absolute right-0 bottom-[3vw] h-auto w-[10vw]"
            />
          </div>
        </>
      }
      className={"flex flex-col overflow-hidden bg-neutral-100"}
    >
      {/* tabel jadwal dan hasil */}
      <div
        data-aos="fade-up"
        className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <Jadwal className="lg:basis-2/3" />
        {/* <Hasil className="lg:basis-1/3" /> */}
      </div>
      <Image
        src="/2025/porsenigama/assets/beranda/jadwal/pagerMob.svg"
        alt="pager"
        width={200}
        height={200}
        className="relative right-1/2 bottom-[-12vw] left-[49%] z-20 -mx-[50vw] block w-[102vw] max-w-none md:bottom-[-6vw] lg:hidden"
      />
      <Image
        src="/2025/porsenigama/assets/beranda/jadwal/pager.svg"
        alt="pager"
        width={200}
        height={200}
        className="relative right-1/2 bottom-[-5vw] left-[49%] z-20 -mx-[60vw] hidden w-[102vw] max-w-none overflow-x-hidden lg:-mx-[50vw] lg:block xl:bottom-[-6vw]"
      />
    </DefaultLayout>
  );
};

export default JadwalHasil;
