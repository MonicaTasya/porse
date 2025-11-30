import Minigame from "@/modules/permainan/Minigame";
import { GameProvider } from "@/modules/permainan/utils/gameContext";

export default function Page() {
  return (
    <GameProvider>
      <Minigame />
    </GameProvider>
  );
}
