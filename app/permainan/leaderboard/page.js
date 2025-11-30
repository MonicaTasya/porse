import Leaderboard from "@/modules/permainan/Leaderboard";
import { GameProvider } from "@/modules/permainan/utils/gameContext";

export default function LeaderboardPage() {
  return (
    <GameProvider>
      <Leaderboard />
    </GameProvider>
  );
}
