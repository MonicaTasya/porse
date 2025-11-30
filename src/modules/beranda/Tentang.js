import Image from "next/image";
import DefaultLayout from "@/components/Layout/DefaultLayout";

const Tentang = () => {
  return (
    <DefaultLayout
      className="relative items-center justify-center text-neutral-100"
      decoration={
        <Image
          className="pointer-events-none absolute top-0 right-0 h-full w-full object-cover"
          src="/2025/porsenigama/assets/beranda/tentang/bg-tentang.webp"
          alt="background tentang"
          fill
        />
      }
    >
      <div
        data-aos="zoom-in"
        className="xs:gap-12 flex h-full w-full flex-col items-center justify-center gap-8 md:gap-16 lg:flex-row lg:gap-x-16 lg:gap-y-0"
      >
        {/* Video section*/}
        <div className="order-1 flex justify-center pl-0 md:flex-none md:justify-start lg:pl-[4.5rem] xl:pl-[2rem]">
          <div className="relative">
            <Image
              className="pointer-events-none absolute -top-[3rem] -left-[6.8rem] hidden w-[7.5rem] lg:block xl:-top-[3.5rem] xl:-left-[8.5rem] xl:w-[9.5rem] 2xl:-top-[4rem] 2xl:-left-[10.5rem] 2xl:w-[11.5rem]"
              src="/2025/porsenigama/assets/beranda/tentang/orang-basket-tentang.webp"
              alt="orang basket"
              width={220}
              height={220}
            />
            {/* Video card */}
            <div className="xs:w-[24rem] relative aspect-video w-[67vw] md:w-[27.5rem] lg:w-[25rem] xl:w-[30rem] 2xl:w-[35rem]">
              <div className="absolute inset-0 z-0 scale-[1.125]">
                <Image
                  className="object-cover"
                  src="/2025/porsenigama/assets/beranda/tentang/bg-video-tentang.webp"
                  alt="background video"
                  fill
                  sizes="w-full h-full"
                />
              </div>

              {/* Video YouTube */}
              <div className="absolute inset-0 z-10">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/Lc2mmIhJmNk?si=5DKApR7Th8hD8KLk"
                  title="Tentang Porsenigama 2025"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

        {/* Description section */}
        <div className="order-2 w-full md:flex-1">
          <h3 className="xs:text-2xl font-komikazoom-regular mb-4 text-center text-[4.5vw] font-bold tracking-wider md:text-[2.1rem] lg:text-left lg:text-[1.8rem] xl:text-[2rem]">
            TENTANG PORSENIGAMA 2025
          </h3>
          <p className="xs:text-sm text-justify text-[2.5vw] leading-relaxed md:text-[1rem] lg:text-[1rem] xl:text-base">
            Pekan Olahraga dan Seni Universitas Gadjah Mada (Porsenigama) adalah ajang olahraga dan
            seni tahunan yang melibatkan kontingen dari berbagai Fakultas dan Sekolah di UGM. Acara
            ini diselenggarakan berdasarkan RKAT atau program FORKOM UKM UGM.
            <br />
            <br />
            Tahun ini, Porsenigama mengusung tema &quot;Jejak Masa, Bekal Untuk Melaju&quot; dan
            tagline &quot;Ukir Kisah Sejuta Asa, Gelora Langkah Porsenigama.&quot;
          </p>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Tentang;
