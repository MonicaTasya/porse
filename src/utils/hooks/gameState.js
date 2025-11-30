"use client";
import Arrow from "@/components/Permainan/minigame/Arrow";
import Gamelan from "@/components/Permainan/minigame/Gamelan";
import { BallProvider } from "@/components/Permainan/minigame/Ball";

const GAMELANS = [
  { id: 1, color: "bg-red-500" },
  { id: 2, color: "bg-green-500" },
  { id: 3, color: "bg-blue-500" },
];

function GameState() {
  return (
    <main className="relative flex h-full w-full max-w-4xl flex-col items-center justify-between p-5">
      <div className="flex w-full flex-row justify-between">
        {GAMELANS.map((gamelan) => (
          <Gamelan key={gamelan.id} id={gamelan.id} GamColor={gamelan.color} />
        ))}
      </div>
      <Arrow />
    </main>
  );
}

export function GameStateWithProvider() {
  return (
    <BallProvider>
      <GameState />
    </BallProvider>
  );
}

export { GameState };
export default GameStateWithProvider;
