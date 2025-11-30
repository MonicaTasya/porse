import { ArrowRight, ArrowUpRight } from "lucide-react";
import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";
import { Button } from "../Layout/Button";

const KontingenCaborGameaCard = ({ type = "kontingen" }) => {
  const contentConfig = {
    kontingen: {
      title: "KONTINGEN",
      buttonText: "Cari Kontingemu",
      link: "/kontingen",
    },
    cabangLomba: {
      title: "CABANG LOMBA",
      buttonText: "Lihat Cabang Lomba",
      link: "/cabang-lomba",
    },
    permainan: {
      title: "PERMAINAN",
      buttonText: "Main Sekarang",
      link: "/permainan",
    },
  };

  const config = contentConfig[type] || contentConfig.kontingen;

  return (
    <div className="shadow-offset-yellow-blue bg-neutral-100 p-6 text-black">
      {/* Head */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <p className="font-komikazoom-regular" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>
          {config.title}
        </p>
        <div className="flex gap-2 text-neutral-800">
          {type === "kontingen" && (
            <>
              <p className="xxs:px-[14px] rounded-lg border border-neutral-800 px-[8px] py-2 text-[10px] md:text-[14px]">
                Jadwal
              </p>
              <p className="xxs:px-[14px] rounded-lg border border-neutral-800 px-[8px] py-2 text-[10px] md:text-[14px]">
                Medali
              </p>
              <p className="xxs:px-[14px] rounded-lg border border-neutral-800 px-[8px] py-2 text-[10px] md:text-[14px]">
                Klasemen
              </p>
            </>
          )}
          {type === "cabangLomba" && (
            <>
              <p className="rounded-lg border border-neutral-800 px-[14px] py-2 text-[10px] md:text-[14px]">
                Seni
              </p>
              <p className="rounded-lg border border-neutral-800 px-[14px] py-2 text-[10px] md:text-[14px]">
                Olahraga
              </p>
            </>
          )}
          {type === "permainan" && (
            <>
              <p className="xxs:px-[14px] rounded-lg border border-neutral-800 px-[8px] py-2 text-[10px] md:text-[14px]">
                Papan Peringkat
              </p>
              <p className="rounded-lg border border-neutral-800 px-[14px] py-2 text-[10px] md:text-[14px]">
                Hadiah
              </p>
            </>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col justify-between pt-3 md:flex-row">
        <div
          className="md:max-w-[45%] lg:max-w-90"
          style={{ fontSize: "clamp(14px, 1.5vw, 16px)" }}
        >
          {type === "kontingen" && (
            <>
              Dapatkan{" "}
              <span className="font-bold">semua informasi seputar fakultas atau sekolahmu</span>{" "}
              selama Porsenigama 2025!
            </>
          )}
          {type === "cabangLomba" && (
            <>
              Ketahui segala hal seputar <span className="font-bold">cabang-cabang lomba</span>{" "}
              Porsenigama 2025.
            </>
          )}
          {type === "permainan" && (
            <>
              Mainkan <span className="font-bold">game lari tanpa akhir</span> dan{" "}
              <span className="font-bold">raih skor tertinggi</span> untuk memenangkan hadiah!
            </>
          )}
        </div>
        <div className="mt-3 flex shrink-0 items-start justify-end md:mt-0">
          <Link href={config.link}>
            <Button
              variant={config.buttonVariant}
              className="xxs:!text-[2.8vw] xs:!text-base !text-[3.3vw]"
            >
              <span>{config.buttonText}</span>
              {type === "permainan" ? (
                <ArrowUpRight className="h-5 w-5" />
              ) : (
                <ArrowRight className="h-5 w-5" />
              )}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

KontingenCaborGameaCard.propTypes = {
  type: PropTypes.oneOf(["kontingen", "cabangLomba", "permainan"]),
};

export default KontingenCaborGameaCard;
