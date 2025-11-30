import Permainan from "@/modules/permainan/Permainan";
import { GameProvider } from "@/modules/permainan/utils/gameContext";

export default function Page() {
  return (
    <GameProvider>
      <Permainan />
    </GameProvider>
  );
}
