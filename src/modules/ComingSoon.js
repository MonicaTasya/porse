import Image from "next/image";
import DefaultLayout from "@/components/Layout/DefaultLayout";

export default function ComingSoon() {
  return (
    <DefaultLayout
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-[-2rem] left-[0rem] h-[20rem] w-[20rem] md:left-[-8rem] md:h-[20rem] md:w-[39rem] lg:top-[-2.5rem] lg:left-[0rem] lg:h-[40rem] lg:w-[40rem]"
            src={`/2025/porsenigama/assets/jadwal/petir.svg`}
            width={1000}
            height={1000}
            alt="petir"
          />
          <Image
            className="pointer-events-none absolute top-[42rem] right-[-4rem] h-[12rem] w-[12rem] sm:top-[36rem] sm:h-[15rem] sm:w-[15rem] md:right-[-4rem] lg:h-[22.5rem] lg:w-[22.5rem] xl:top-[32rem] xl:h-[25rem] xl:w-[25rem]"
            src={`/2025/porsenigama/assets/jadwal/sleding.svg`}
            width={400}
            height={400}
            alt="sleding"
          />
        </>
      }
      className="h-screen justify-center overflow-hidden bg-neutral-100"
    >
      <div className="flex flex-col items-center">
        <Image
          src="/2025/porsenigama/assets/beranda/coming-soon/coming-soon-element.webp"
          alt="Coming Soon"
          width={450}
          height={450}
          className="w-[75vw] sm:w-[30rem] md:w-[35rem]"
          priority
        />
      </div>
    </DefaultLayout>
  );
}
