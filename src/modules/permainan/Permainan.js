"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import UI from "./components/games/UI";
import Player from "./components/games/Player";
import Obstacles from "./components/games/Obstacles";
import Background from "./components/games/Background";
import PowerUps from "./components/games/PowerUps";
import Collectibles from "./components/games/Collectibles";
import MobileControls from "./components/games/MobileControls";
import GameModal from "./components/elements/GameModal";
import PauseModal from "./components/elements/PauseModal";
import EnergyDepletedModal from "./components/games/EnergyDepletedModal";
import Sidebar from "./components/elements/Sidebar";
import { useGameState } from "./utils/gameStats";
import { usePageVisibility } from "@/utils/helpers/pageVisibility";
import { useGame } from "./utils/gameContext";
import { secureStorage } from "./utils/secureStorage";
import Image from "next/image";

export default function GameModule() {
  const [sidebarColor, setSidebarColor] = useState("from-sky-300 to-sky-500");

  // memoize sidebar classes
  const leftSidebarClasses = React.useMemo(
    () =>
      `hidden flex-1 bg-gradient-to-b ${sidebarColor} transition-all duration-1000 ease-in-out lg:block`,
    [sidebarColor],
  );
  const rightSidebarClasses = React.useMemo(
    () =>
      `hidden flex-1 bg-gradient-to-b ${sidebarColor} transition-all duration-1000 ease-in-out lg:block`,
    [sidebarColor],
  );

  const {
    gameState,
    player,
    obstacles,
    collectibles,
    powerUps,
    activePowerUps,
    backgroundSpeed,
    score,
    energyDrinks,
    torches,
    gameSpeed,
    showEnergyDepletedModal,
    updatePlayer,
    addObstacle,
    addCollectible,
    addPowerUp,
    updateObstacles,
    updateCollectibles,
    updatePowerUps,
    resetGame,
    setGameOver,
    pauseGame,
    resumeGame,
    backToMenu,
    handleEnergyDepletedMinigame,
    handleEnergyDepletedGameOver,
    restartGameFromMinigame,
  } = useGameState();

  const gameLoopRef = useRef();
  const lastObstacleTime = useRef(0);
  const lastCollectibleTime = useRef(0);
  const lastPowerUpTime = useRef(0);
  const isVisible = usePageVisibility();

  // Handle start game - just call resetGame which already handles torch restoration
  const handleStartGame = () => {
    resetGame();
  };

  // Game loop
  const gameLoop = useCallback(() => {
    if (gameState !== "playing") return;

    const now = Date.now();

    updatePlayer();

    updateObstacles();

    updateCollectibles();

    updatePowerUps();

    // Spawn new obstacles
    if (now - lastObstacleTime.current > 3000 + Math.random() * 2000) {
      addObstacle();
      lastObstacleTime.current = now;
    }

    // Spawn torches
    if (now - lastCollectibleTime.current > 3000 + Math.random() * 2000) {
      addCollectible();
      lastCollectibleTime.current = now;
    }

    // Spawn power-ups
    if (now - lastPowerUpTime.current > 8000 + Math.random() * 5000) {
      addPowerUp();
      lastPowerUpTime.current = now;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [
    gameState,
    updatePlayer,
    updateObstacles,
    updateCollectibles,
    updatePowerUps,
    addObstacle,
    addCollectible,
    addPowerUp,
  ]);

  // Handle returning from minigame
  useEffect(() => {
    // Check if we're in the main game route and returning from minigame
    if (typeof window !== "undefined" && window.location.pathname.includes("/permainan/main")) {
      const gameProgress = secureStorage.getGameProgress();
      if (gameProgress && gameProgress.torches !== undefined) {
        // Returning from minigame - restore progress and show menu (or modal if no energy)
        restartGameFromMinigame();
      }
    }
  }, [restartGameFromMinigame]); // Handle minigame return

  // Start game loop
  useEffect(() => {
    if (gameState === "playing") {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameLoop]);

  // Handle page visibility
  // useEffect(() => {
  //   if (!isVisible && gameState === "playing") {
  //     pauseGame();
  //   }
  // }, [isVisible, gameState, pauseGame]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== "playing") return;

      if (e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") {
        e.preventDefault();
        updatePlayer("jump");
      } else if (e.code === "ArrowDown" || e.code === "KeyS" || e.code === "ShiftLeft") {
        e.preventDefault();
        updatePlayer("duck");
      }
    };

    const handleKeyUp = (e) => {
      if (gameState !== "playing") return;

      if (e.code === "ArrowDown" || e.code === "KeyS" || e.code === "ShiftLeft") {
        e.preventDefault();
        updatePlayer("normal");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameState, updatePlayer]);

  const handleMobileJump = () => {
    if (gameState === "playing") {
      updatePlayer("jump");
    }
  };

  const handleMobileDuck = () => {
    if (gameState === "playing") {
      updatePlayer("duck");
    }
  };

  const handleMobileDuckRelease = () => {
    if (gameState === "playing") {
      updatePlayer("normal");
    }
  };

  const handlePause = () => {
    if (gameState === "playing") {
      pauseGame();
    } else if (gameState === "paused") {
      resumeGame();
    }
  };

  const { setEnergyDrinks } = useGame();

  const handleRestart = () => {
    resetGame();
  };

  const handleEnergyRefill = () => {};

  const handleBackgroundChange = useCallback((newColor) => {
    // Tidak perlu update sidebar color lagi karena sidebar sekarang putih fix
  }, []);

  return (
    <div className="-z-10 flex min-h-screen w-full items-center justify-center bg-neutral-100 select-none">
      {/* Game Container - Portrait aspect ratio */}
      <div className="relative z-10 aspect-[9/16] h-screen bg-gradient-to-b from-blue-400 to-blue-600 select-none">
        {/* Background */}
        <Background speed={backgroundSpeed} onBackgroundChange={handleBackgroundChange} />

        {/* Game UI */}
        <UI
          score={score}
          torches={torches}
          energyDrinks={energyDrinks}
          activePowerUps={activePowerUps}
          onPause={handlePause}
          onEnergyRefill={handleEnergyRefill}
        />

        {/* Game Area - Portrait */}
        <div className="relative flex aspect-[9/16] h-[100dvh] items-center justify-center overflow-hidden">
          <div className="relative aspect-[9/16] h-full w-full bg-transparent">
            {/* Player */}
            <Player
              x={player.x}
              y={player.y}
              state={player.state}
              isOnRock={player.isOnRock}
              hasDoubleJump={player.hasDoubleJump}
              jumpCount={player.jumpCount}
              activePowerUps={activePowerUps}
            />

            {/* Obstacles */}
            <Obstacles obstacles={obstacles} />

            {/* Collectibles */}
            <Collectibles collectibles={collectibles} />

            {/* Power-ups */}
            <PowerUps powerUps={powerUps} />
          </div>

          {/* Mobile Controls - moved inside to avoid being cut off */}
          <MobileControls
            onJump={handleMobileJump}
            onDuck={handleMobileDuck}
            onDuckRelease={handleMobileDuckRelease}
            hasDoubleJump={player.hasDoubleJump}
            activePowerUps={activePowerUps}
          />
        </div>

        {/* Modals */}
        {gameState === "paused" && !showEnergyDepletedModal && (
          <PauseModal onResume={resumeGame} onBackToMenu={backToMenu} />
        )}

        {gameState === "menu" && (
          <GameModal title="Malinko di belakang!" onStart={handleStartGame} />
        )}

        {/* Energy Depleted Modal */}
        <EnergyDepletedModal
          isVisible={showEnergyDepletedModal}
          onMinigame={handleEnergyDepletedMinigame}
          onGameOver={handleEnergyDepletedGameOver}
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
    </div>
  );
}
