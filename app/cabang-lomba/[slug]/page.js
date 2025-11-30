import PropTypes from "prop-types";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { cabangLombaData } from "@/utils/data/cabangLombaData";
import { H1K, H4K, H6K, B1G } from "@/components/Element/Typography";
import DefaultLayout from "@/components/Layout/DefaultLayout";
import Link from "next/link";
import HasilLombaList from "@/components/Element/cabang-lomba/HasilLombaList";
import ScheduleItem from "@/components/Element/cabang-lomba/ScheduleItem";
import HeaderCabangLomba from "@/components/Element/cabang-lomba/HeaderCabangLomba";
import { Button } from "@/components/Layout/Button";
import fetchJadwalData from "@/modules/jadwal/utils/fetchJadwal";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";

export async function generateStaticParams() {
  return cabangLombaData.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CabangLombaDetailPage({ params }) {
  const { slug } = await params;
  const cabangLomba = cabangLombaData.find((item) => item.slug === slug);

  if (!cabangLomba) {
    notFound();
  }

  let jadwalItems = [];
  try {
    const candidates = [slug, slug.replace(/-/g, " "), cabangLomba.title];
    let raw = [];
    for (let i = 0; i < candidates.length; i++) {
      const q = candidates[i];
      if (!q) continue;
      const res = await fetchJadwalData({ event: q });
      if (Array.isArray(res) && res.length > 0) {
        raw = res;
        break;
      }
    }

    if (Array.isArray(raw) && raw.length > 0) {
      jadwalItems = raw.map((it, idx) => ({
        id: it.id || idx,
        waktu: it.hour || it.time || "--:--",
        tanggal: `${it.date || ""} ${it.month || ""} ${it.year || ""}`.trim(),
        nama: it.event || it.lomba || "Pertandingan",
        lokasi: it.location || it.lokasi || "GOR Pancasila",
      }));
    }
  } catch (e) {
    jadwalItems = [];
  }

  if (jadwalItems.length === 0) {
    try {
      const all = await fetchJadwalData();
      if (Array.isArray(all) && all.length > 0) {
        const candidatesArr = [slug, slug.replace(/-/g, " "), cabangLomba.title];
        const normalizedCandidates = candidatesArr.map((s) => (s || "").toString().toLowerCase());

        const matched = all.filter((it) => {
          const checkStrings = [];
          if (it.event) checkStrings.push(it.event.toString());
          if (it.lomba) checkStrings.push(it.lomba.toString());

          if (it.lomba && typeof it.lomba === "object") {
            try {
              const s = JSON.stringify(it.lomba).toLowerCase();
              checkStrings.push(s);
            } catch (ex) {}
          }

          const hay = checkStrings.join(" ").toLowerCase();

          return normalizedCandidates.some((c) => c && hay.includes(c));
        });

        if (matched.length > 0) {
          jadwalItems = matched.map((it, idx) => ({
            id: it.id || idx,
            waktu: it.hour || it.time || "--:--",
            tanggal: `${it.date || ""} ${it.month || ""} ${it.year || ""}`.trim(),
            nama: it.event || it.lomba || "Pertandingan",
            lokasi: it.location || it.lokasi || "GOR Pancasila",
          }));
        }
      }
    } catch (err) {}
  }

  const jadwalNodes = [];
  for (let i = 0; i < jadwalItems.length; i++) {
    const it = jadwalItems[i];
    jadwalNodes.push(<ScheduleItem key={it.id} item={it} />);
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
      <div className="relative z-10 w-full">
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/cabang-lomba">
            <Button variant="blue" size="sm">
              <ArrowLeft className="h-4 w-4" />
              <span className="ml-2 text-sm">Kembali</span>
            </Button>
          </Link>
        </div>

        {/* Header Section */}
        <HeaderCabangLomba cabangLomba={cabangLomba} />

        {/* Main content */}
        <div className="grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="shadow-offset-blue min-h-[36.5rem] border border-neutral-300 bg-white p-6 text-neutral-950">
              <H4K className="mb-4 text-2xl md:text-3xl lg:text-4xl">JADWAL LOMBA</H4K>

              {/* schedule items */}
              <div className="max-h-[31rem] space-y-4 overflow-y-auto">
                {jadwalNodes.length > 0 ? (
                  jadwalNodes
                ) : (
                  <div className="bg-bright-yellow-100 rounded-md border border-neutral-200 p-4 text-neutral-900">
                    Belum ada jadwal untuk lomba ini.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Hasil Lomba sidebar */}
          <aside className="md:col-span-1">
            <div className="w-[103%] space-y-6">
              <H6K className="my-4 text-neutral-950">Hasil Lomba</H6K>
              <HasilLombaList lomba={cabangLomba.title} />
            </div>
          </aside>
        </div>
      </div>
    </DefaultLayout>
  );
}

CabangLombaDetailPage.propTypes = {
  params: PropTypes.shape({
    slug: PropTypes.string.isRequired,
  }).isRequired,
};
