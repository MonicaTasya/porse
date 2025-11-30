import { H7G, B2G } from "@/components/Element/Typography";
import { Button } from "@/components/Layout/Button";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <DefaultLayout
      className="flex h-screen flex-col items-center justify-center bg-white bg-no-repeat text-center"
      style={{
        backgroundImage:
          "url('/2025/porsenigama/not-found-kiri.svg'), url('/2025/porsenigama/not-found-kanan.svg')",
        backgroundPosition: "-1% 0%, 102% 100%",
        backgroundSize: "40%, 40%",
      }}
      decoration={
        <>
          <Image
            className="pointer-events-none absolute bottom-0 left-1/2 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/klasemen/gor-pancas-ungu.svg"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <div className="flex justify-center">
        <Image
          src="/2025/porsenigama/lukis-digital.svg"
          alt="Not Found Illustration"
          width={250}
          height={250}
          className="h-auto w-full max-w-[180px] object-contain md:max-w-[250px]"
        />
      </div>
      <H7G className="text-neutral-1000 font-bold md:text-[34px] md:leading-[51px]">
        Maaf, halaman yang dicari tidak ditemukan!
      </H7G>
      <Link href={"/"}>
        <Button variant={"purple"} className="mt-7 md:mt-11">
          <ArrowLeft />
          <B2G>Kembali ke Beranda</B2G>
        </Button>
      </Link>
    </DefaultLayout>
  );
}
