import EnergyDrinks from "@/modules/permainan/components/games/EnergyDrinks";
import MinigameStateWithProvider from "@/modules/permainan/utils/minigameState";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function Minigame() {
  return (
    <main className="flex flex-col items-center justify-center overflow-y-hidden bg-neutral-100 md:h-screen">
      <div className="relative z-10 flex !aspect-[9/16] w-screen max-w-4xl flex-col items-center justify-between shadow-2xl md:h-screen md:w-fit">
        <div className="flex h-full w-full flex-col items-end justify-between gap-20">
          <div className="m-4 flex w-fit flex-row items-center gap-2">
            <Link href={`/permainan/main`}>
              <button className="rounded-lg bg-purple-600 p-2 text-sm font-bold text-white transition-colors hover:bg-purple-700">
                <ChevronLeft className="size-6" />
              </button>
            </Link>
            <EnergyDrinks path={"minigame"} />
          </div>
          <MinigameStateWithProvider />
        </div>
        <Image
          src="/2025/porsenigama/assets/permainan/bg-gor.webp"
          alt="Background"
          width={900}
          height={1080}
          className="absolute bottom-0 -z-10 aspect-[9/16] h-screen w-auto object-cover"
        />
      </div>
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kanan.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute right-0 object-contain"
      />
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kiri.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute left-0 object-contain"
      />
    </main>
  );
}
