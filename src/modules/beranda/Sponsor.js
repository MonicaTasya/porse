import DefaultLayout from "@/components/Layout/DefaultLayout";
import Image from "next/image";
import PropTypes from "prop-types";
import { cn } from "@/utils/helpers/cn";

const sponsor = [
  "kukubima.webp",
  "pocari.webp",
  "kai.webp",
  "byu.webp",
  "slumun.webp",
  "bsm.webp",
  "gojek.webp",
  "everyprint.webp",
  "kmi.webp",
  "pertamina.webp",
  "hikana.webp",
  "petrokimia.webp",
];

const medpart = ["ugm-online.webp", "ugm-channel.webp"];

const GridSponsor = ({
  images = [],
  topSponsorClass = "w-[50vw] lg:w-[35vw] 2xl:w-[35rem]",
  largeClass = "w-[25vw] lg:w-[20vw] 2xl:w-[20rem]",
  mediumClass = "w-[20vw] lg:w-[15vw] 2xl:w-[15rem]",
  smallClass = "w-[15vw] lg:w-[12vw] 2xl:w-[12rem]",
  largeIndices = [1, 2],
  mediumIndices = [3, 4, 5, 6],
}) => {
  return (
    <div className={cn("mt-4 flex flex-col items-center gap-[3vw] xl:gap-[1vw]")}>
      {images.length > 0 && (
        <div className={cn("flex items-center justify-center", topSponsorClass)}>
          <Image
            src={`/2025/porsenigama/assets/beranda/sponsor/${images[0]}`}
            alt="main-sponsor"
            width={400}
            height={200}
            className="h-auto w-full"
            priority={true}
          />
        </div>
      )}

      <p className="mt-6 flex justify-center text-center text-[6.5vw] font-bold sm:text-[2.5rem] lg:text-[3rem]">
        Sponsor
      </p>

      <div className="grid grid-cols-3 items-center justify-items-center gap-[6vw] xl:gap-[4vw]">
        {images.slice(1).map((src, i) => {
          const adjustedIndex = i + 1;

          let wrapperClass;
          if (largeIndices.includes(adjustedIndex)) {
            wrapperClass = largeClass;
          } else if (mediumIndices.includes(adjustedIndex)) {
            wrapperClass = mediumClass;
          } else {
            wrapperClass = smallClass;
          }

          return (
            <div
              key={adjustedIndex}
              className={cn("flex items-center justify-center", wrapperClass)}
            >
              <Image
                src={`/2025/porsenigama/assets/beranda/sponsor/${src}`}
                alt={`sponsor-${adjustedIndex}`}
                width={400}
                height={200}
                className="h-auto w-full"
                priority={false}
              />
            </div>
          );
        })}
      </div>

      <p className="mt-8 flex justify-center text-center text-[6.5vw] font-bold sm:text-[2.5rem] lg:text-[3rem]">
        Media Partner
      </p>

      <div className={cn("mt-4 flex w-full items-center justify-center gap-[6vw] xl:gap-[4vw]")}>
        {medpart.map((src, i) => {
          return (
            <div className={cn("flex w-full items-center justify-center", largeClass)} key={i}>
              <Image
                src={`/2025/porsenigama/assets/beranda/sponsor/${src}`}
                alt="main-sponsor"
                width={400}
                height={200}
                className="h-auto w-full"
                priority={true}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Sponsor = ({ images = sponsor }) => {
  return (
    <DefaultLayout
      className="font-komikazoom-regular bg-light-blue-900 text-neutral-100"
      decoration={
        <>
          <Image
            src="/2025/porsenigama/assets/beranda/sponsor/leftFlag.webp"
            alt="flag"
            width={200}
            height={200}
            className="absolute bottom-[-1vw] left-[22vw] w-[15vw] -translate-x-1/2 lg:left-[37vw] lg:w-[7vw]"
          />
          <Image
            src="/2025/porsenigama/assets/beranda/sponsor/gor.svg"
            alt="gor"
            width={200}
            height={200}
            className="absolute bottom-0 left-1/2 w-[35vw] -translate-x-1/2 lg:w-[15vw]"
          />
          <Image
            src="/2025/porsenigama/assets/beranda/sponsor/rightFlag.webp"
            alt="flag"
            width={200}
            height={200}
            className="absolute right-[8vw] bottom-[-1vw] w-[15vw] -translate-x-1/2 lg:right-[30vw] lg:w-[7vw]"
          />
        </>
      }
    >
      <p className="flex justify-center text-center text-[6.5vw] font-bold sm:text-[2.5rem] lg:text-[3rem]">
        Official Partner
      </p>

      <div data-aos="fade-up" className="mb-[3vw] flex justify-center">
        <GridSponsor images={images} columns={3} />
      </div>
    </DefaultLayout>
  );
};

GridSponsor.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string),
  columns: PropTypes.number,
  largeClass: PropTypes.string,
  mediumClass: PropTypes.string,
  smallClass: PropTypes.string,
  topSponsorClass: PropTypes.string,
  largeIndices: PropTypes.arrayOf(PropTypes.number),
  mediumIndices: PropTypes.arrayOf(PropTypes.number),
};

Sponsor.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string),
};

export default Sponsor;
