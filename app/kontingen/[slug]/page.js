import PropTypes from "prop-types";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { kontingenData } from "@/utils/data/kontingenData";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import HeaderKontingen from "@/components/Element/kontingen/HeaderKontingen";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import KontingenSchedule from "@/components/Element/kontingen/KontingenSchedule";
import KontingenKlasemen from "@/components/Element/kontingen/KontingenKlasemen";
import BackButton from "@/components/Element/kontingen/BackButton";
import { Button } from "@/components/Layout/Button";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return kontingenData.map((item) => ({
    slug: item.slug,
  }));
}

export default async function KontingenDetailPage({ params }) {
  const { slug } = await params;
  const kontingen = kontingenData.find((item) => item.slug === slug);

  if (!kontingen) {
    notFound();
  }

  return (
    <DefaultLayout
      className="relative overflow-hidden bg-neutral-100"
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-0 right-[-7rem] w-auto"
            src="/2025/porsenigama/assets/cabang-lomba/petir-kanan.webp"
            alt="petir kanan"
            width={300}
            height={1000}
            priority
          />
          <Image
            className="pointer-events-none absolute top-0 left-[-7rem] w-auto"
            src="/2025/porsenigama/assets/cabang-lomba/petir-kiri.webp"
            alt="petir kiri"
            width={300}
            height={1000}
          />
          <Image
            className="pointer-events-none absolute bottom-[-1.5rem] left-1/2 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/cabang-lomba/gor-pancas.webp"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <NavbarResolver />
      <div className="relative z-10 mb-8 w-full">
        {/* Back Button */}
        <div className="mb-4">
          <Suspense
            fallback={
              <Button variant="blue" size="sm" disabled>
                <ArrowLeft className="h-4 w-4" />
                <span className="ml-2 text-sm">Kembali</span>
              </Button>
            }
          >
            <BackButton />
          </Suspense>
        </div>

        {/* Header Section */}
        <HeaderKontingen kontingen={kontingen} />

        {/* Main content */}
        <div className="grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Rank/Statistics Sidebar */}
          <aside className="lg:col-span-1">
            <KontingenKlasemen kontingen={kontingen} />
          </aside>

          {/* Schedule Content */}
          <div className="lg:col-span-3">
            <KontingenSchedule kontingen={kontingen} />
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
}

KontingenDetailPage.propTypes = {
  params: PropTypes.shape({
    slug: PropTypes.string.isRequired,
  }).isRequired,
};
