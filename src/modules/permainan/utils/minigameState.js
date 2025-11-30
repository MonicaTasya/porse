"use client";
import Arrow from "@/modules/permainan/components/games/Arrow";
import Gamelan from "@/modules/permainan/components/games/Gamelan";
import { BallProvider, useBall } from "@/modules/permainan/components/games/Ball";
import { useRef, useEffect } from "react";

const GAMELANS = [
  { id: 1, src: "/2025/porsenigama/assets/permainan/minigames/gongmerah.webp" },
  { id: 2, src: "/2025/porsenigama/assets/permainan/minigames/gonghijau.webp" },
  { id: 3, src: "/2025/porsenigama/assets/permainan/minigames/gongbiru.webp" },
];

function MinigameState() {
  const gamelanRefs = useRef([]);
  const shootHandlerRef = useRef(null);
  const { setTargetGamelanId, setTargetPattern, targetPattern, currentTargetIndex } = useBall();

  useEffect(() => {
    // Initialize a new pattern of 3 gamelans
    const newPattern = [];
    for (let i = 0; i < 3; i++) {
      newPattern.push(Math.floor(Math.random() * 3) + 1);
    }
    setTargetPattern(newPattern);
    setTargetGamelanId(newPattern[0]); // Set first target in the pattern
  }, [setTargetGamelanId, setTargetPattern]);

  const handleClick = () => {
    if (shootHandlerRef.current) {
      shootHandlerRef.current();
    }
  };

  return (
    <div
      className="relative flex h-[70vh] w-full max-w-4xl flex-col items-center justify-between p-5"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Tembak panah"
    >
      <div className="flex w-full flex-row justify-between">
        {GAMELANS.map((gamelan) => (
          <Gamelan
            key={gamelan.id}
            id={gamelan.id}
            GamColor={gamelan.color}
            src={gamelan.src}
            ref={(el) => (gamelanRefs.current[gamelan.id] = el)}
            className="h-48 w-28 sm:h-40 sm:w-24 md:h-60 md:w-36"
          />
        ))}
      </div>
      <Arrow gamelanRefs={gamelanRefs} onShoot={shootHandlerRef} />
    </div>
  );
}

export function MinigameStateWithProvider() {
  return (
    <BallProvider>
      <MinigameState />
    </BallProvider>
  );
}

export { MinigameState };
export default MinigameStateWithProvider;
