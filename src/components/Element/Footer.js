"use client";
import { B1G, B2G } from "@/components/Element/Typography";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Image from "next/image";
import PropTypes from "prop-types";
import { PiTiktokLogo } from "react-icons/pi";
import { FaInstagram } from "react-icons/fa6";
import { FiYoutube } from "react-icons/fi";
import { RiTwitterLine } from "react-icons/ri";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Kompetisi = [
  { name: "Klasemen", href: "/klasemen/" },
  { name: "Jadwal", href: "/jadwal/" },
  { name: "Kontingen", href: "/kontingen/" },
  { name: "Cabang Lomba", href: "/cabang-lomba/" },
];
const Publikasi = [
  { name: "Galeri", href: "/galeri/" },
  { name: "FAQ", href: "/faq/" },
  { name: "Permainan", href: "/permainan/" },
];
const Medsos = [
  { href: "https://www.instagram.com/porsenigama/", icon: FaInstagram },
  { href: "https://youtube.com/@porsenigamatv", icon: FiYoutube },
  { href: "https://www.tiktok.com/@porsenigama", icon: PiTiktokLogo },
  { href: "https://twitter.com/porsenigama", icon: RiTwitterLine },
];

const color = {
  "/": {
    bgColor: "bg-light-blue-1000",
    bgIcon: "bg-light-blue-800",
  },
  "/cabang-lomba/": {
    bgColor: "bg-light-blue-1000",
    bgIcon: "bg-light-blue-800",
  },
  "/kontingen/": {
    bgColor: "bg-light-blue-1000",
    bgIcon: "bg-light-blue-800",
  },
  "/jadwal/": {
    bgColor: "bg-purple-1000",
    bgIcon: "bg-purple-800",
  },
  "/klasemen/": {
    bgColor: "bg-purple-1000",
    bgIcon: "bg-purple-800",
  },
  "/faq/": {
    bgColor: "bg-purple-1000",
    bgIcon: "bg-purple-800",
  },
};

export const Footer = () => {
  const pathname = usePathname();
  const theme = color[pathname] || {
    bgColor: "bg-purple-1000",
    bgIcon: "bg-purple-800",
  };

  //Hide navbar for included routes
  if (pathname?.includes("/permainan")) {
    return null;
  }

  return (
    <DefaultLayout className={`${theme.bgColor} text-neutral-100 md:!py-[2vw]`}>
      <div className="grid grid-cols-1 gap-[4vw] lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Image
            src="/2025/porsenigama/logo-porsenigama.webp"
            alt="logo"
            width={200}
            height={200}
            className="w-[10vw] lg:w-[3vw]"
          />
          <B1G className="xs:text-[16px] xs:leading-[24px] text-[4vw]">FORKOM UKM UGM</B1G>
          <B2G className="xs:text-[14px] xs:leading-[21px] text-[3vw]">
            Jalan Yacaranda Flat A6, Blimbingsari, Caturtunggal, Depok, Sleman, Daerah Istimewa
            Yogyakarta 55281
          </B2G>
        </div>
        <div className="hidden flex-col gap-4 lg:flex">
          <B2G className="font-bold">Kompetisi</B2G>
          {Kompetisi.map((item, index) => (
            <Link key={index} href={item.href}>
              <B2G className="hover:underline">{item.name}</B2G>
            </Link>
          ))}
        </div>
        <div className="hidden flex-col gap-4 lg:flex">
          <B2G className="font-bold">Publikasi</B2G>
          {Publikasi.map((item, index) => (
            <Link key={index} href={item.href}>
              <B2G className="hover:underline">{item.name}</B2G>
            </Link>
          ))}
        </div>
        <div className="flex flex-col">
          <B2G className="xs:text-[14px] xs:leading-[21px] text-[3vw]">Hubungi kami melalui</B2G>
          <B2G className="xs:text-[14px] xs:leading-[21px] text-[3vw]">
            media sosial PORSENIGAMA
          </B2G>
          <div className="flex flex-row gap-2">
            {Medsos.map((item, index) => (
              <a
                className={`${theme.bgIcon} my-[1vw] rounded-lg p-[0.8vw] text-neutral-100 transition duration-200 hover:scale-110 hover:cursor-pointer md:p-[0.6vw]`}
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <item.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <hr className="my-[5vw] border-t-2 border-neutral-100 lg:my-[2vw]" />
      <B1G className="xs:text-[16px] xs:leading-[24px] text-center text-[3vw]">
        &copy; 2025 Porsenigama. All rights reserved.
      </B1G>
    </DefaultLayout>
  );
};
Footer.propTypes = {
  bgColor: PropTypes.string,
  bgIcon: PropTypes.string,
};
