import Klasemen from "@/modules/beranda/Klasemen";
import KontingenCaborGame from "@/modules/beranda/KontingenCaborGame";
import Tentang from "@/modules/beranda/Tentang";
import Jadwal from "@/modules/beranda/JadwalHasil";
import Sponsor from "@/modules/beranda/Sponsor";

export default function Home() {
  return (
    <>
      <Klasemen />
      <Jadwal />
      <Tentang />
      <KontingenCaborGame />
      <Sponsor />
    </>
  );
}
