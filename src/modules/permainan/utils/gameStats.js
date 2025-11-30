"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useGame } from "./gameContext";
import { secureStorage } from "./secureStorage";

export const GAME_CONSTANTS = {
  GRAVITY: 0.6, // Gravity
  JUMP_FORCE: -18, // Jump force
  DOUBLE_JUMP_FORCE: -12, // Double jump force
  HORIZONTAL_JUMP_SPEED: 10, // Kecepatan horizontal saat lompat
  PLAYER_X_START: 10, // Player start position (dari kiri)
  PLAYER_X_CENTER: 100, // Player center position (target)
  GAME_WIDTH: 800,
  OBSTACLE_SPEED: 2, // Speed diperlambat kalo nabrak
  ROCK_HEIGHT: 80, // tinggi batu (fallback for legacy)
  ROCK_WIDTH: 160, // lebar batu (fallback for legacy)
  // Boundary constants for responsive teleport
  MOBILE_BOUNDARY: 50, // Mobile boundary distance from screen edge
  DESKTOP_BOUNDARY: 100, // Desktop boundary distance from screen edge
};

// Fixed ground Y values untuk setiap breakpoint - LANGSUNG FIXED VALUE!
// Tested values yang sudah pas untuk setiap ukuran layar
const getGroundY = () => {
  if (typeof window === "undefined") {
    return 600; // SSR fallback
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  // Mobile portrait (base) - iPhone SE, small phones (< 640px)
  if (width < 640) {
    return height >= 800 ? 530 : 480;
  }
  // SM breakpoint - larger phones (640-768px)
  else if (width < 768) {
    return height >= 900 ? 600 : 550;
  }
  // MD breakpoint - tablets portrait (768-1024px)
  else if (width < 1024) {
    return height >= 1024 ? 680 : 620;
  }
  // LG breakpoint - tablets landscape, small laptops (1024-1280px)
  else if (width < 1280) {
    return height >= 900 ? 600 : 550;
  }
  // XL+ breakpoint - desktop, large screens (>= 1280px)
  else {
    return height >= 1080 ? 720 : height >= 900 ? 600 : 550;
  }
};

// Responsive obstacle size helper functions
const getResponsiveObstacleSize = (type = "default") => {
  if (typeof window === "undefined") {
    return type === "rock" ? { width: 48, height: 48 } : { width: 64, height: 64 };
  }

  if (window.getObstacleResponsiveHitbox) {
    return window.getObstacleResponsiveHitbox(type);
  }

  // Fallback calculation if function not available
  const width = window.innerWidth;
  const sizes = {
    rock: {
      base: 60,
      sm: 68,
      md: 72,
      lg: 80,
      xl: 88,
    },
    default: {
      base: 64,
      sm: 72,
      md: 80,
      lg: 88,
      xl: 96,
    },
  };

  const sizeConfig = sizes[type] || sizes.default;
  if (width >= 1280) return { width: sizeConfig.xl, height: sizeConfig.xl };
  if (width >= 1024) return { width: sizeConfig.lg, height: sizeConfig.lg };
  if (width >= 768) return { width: sizeConfig.md, height: sizeConfig.md };
  if (width >= 640) return { width: sizeConfig.sm, height: sizeConfig.sm };
  return { width: sizeConfig.base, height: sizeConfig.base };
};

const getResponsivePlayerSize = () => {
  if (typeof window === "undefined") {
    return { width: 60, height: 60 }; // Server-side fallback
  }

  const width = window.innerWidth;
  if (width >= 1280) return { width: 60, height: 60 }; // xl
  if (width >= 1024) return { width: 60, height: 60 }; // lg
  if (width >= 768) return { width: 60, height: 60 }; // md
  if (width >= 640) return { width: 60, height: 60 }; // sm
  return { width: 60, height: 60 }; // base mobile - consistent with Player.js
};

const OBSTACLE_TYPES = {
  NET: "net", // jump only
  CANVAS: "canvas", // duck only
  GOAL: "goal", // jump or duck
  ROCK: "rock", // can stand above
};

const POWER_UP_TYPES = {
  ARROW: "arrow", // Destroy obstacles
  BRUSH: "brush", // Magnet for torches
  MIC: "mic", // Higher jump
  RACKET: "racket", // Double torch collection
};

export function useGameState() {
  const [gameState, setGameState] = useState("menu"); // menu, playing, paused, gameOver, energyDepleted
  const { energyDrinks, setEnergyDrinks, score, setScore, torches, setTorches } = useGame(); // Use from GameContext instead of useLocalStorage
  const [gameSpeed, setGameSpeed] = useState(1); // Simple state instead of localStorage
  const [showEnergyDepletedModal, setShowEnergyDepletedModal] = useState(false);

  // Use ref for groundY to avoid re-renders and get instant value
  const groundYRef = useRef(getGroundY());

  // Update groundY ref on resize
  useEffect(() => {
    const updateGroundY = () => {
      groundYRef.current = getGroundY();
    };

    updateGroundY();
    window.addEventListener("resize", updateGroundY);
    return () => window.removeEventListener("resize", updateGroundY);
  }, []);

  const [player, setPlayer] = useState({
    x: GAME_CONSTANTS.PLAYER_X_START, // Start dari kiri
    y: 600, // Temporary fallback, will be updated on mount
    velocityY: 0,
    velocityX: 0, // Horizontal velocity for longer jumps
    state: "running", // running, jumping, ducking
    isOnRock: false,
    hasDoubleJump: false, // Track if double jump is available
    jumpCount: 0, // Track number of jumps performed
  });

  const [obstacles, setObstacles] = useState([]);
  const [collectibles, setCollectibles] = useState([]);
  const [powerUps, setPowerUps] = useState([]);
  const [activePowerUps, setActivePowerUps] = useState({});
  const [backgroundSpeed, setBackgroundSpeed] = useState(2);

  const chaserRef = useRef({
    x: GAME_CONSTANTS.PLAYER_X_START - 150,
    y: 600, // Temporary fallback, will be updated on mount
    visible: true,
  });
  const gameTimeRef = useRef(0);
  const collisionCooldownRef = useRef(0); // Prevent double collision detection
  const torchCollectionCooldownRef = useRef(0); // Prevent double torch collection
  const activePowerUpsRef = useRef({}); // Ref for power-ups to avoid stale closure
  const energyDrinksRef = useRef(energyDrinks); // Ref for energyDrinks to avoid stale closure

  // Initialize player and chaser Y position with correct ground on mount
  useEffect(() => {
    const correctGroundY = getGroundY();
    setPlayer((prev) => ({ ...prev, y: correctGroundY }));
    chaserRef.current.y = correctGroundY;
  }, []);

  // Power-up expiration system - runs continuously
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setActivePowerUps((prev) => {
        const filtered = {};
        let hasChanges = false;

        Object.keys(prev).forEach((key) => {
          if (prev[key] && prev[key].endTime && prev[key].endTime > now) {
            filtered[key] = prev[key];
          } else {
            hasChanges = true;
          }
        });

        activePowerUpsRef.current = filtered;

        return hasChanges ? filtered : prev;
      });
    }, 100); // Check every 100ms

    return () => clearInterval(interval);
  }, []);

  // Update energy drinks ref but don't auto-trigger game over
  useEffect(() => {
    energyDrinksRef.current = energyDrinks; // Update ref
  }, [energyDrinks]);

  // Game over only triggers when energy drinks = 0 AND player hits obstacle

  const updatePlayer = useCallback(
    (action) => {
      setPlayer((prev) => {
        let newState = { ...prev };

        switch (action) {
          case "jump":
            // Standard jump: from ground or rock
            if (prev.state !== "jumping" && (prev.y >= groundYRef.current || prev.isOnRock)) {
              newState.velocityY =
                activePowerUps.mic && activePowerUps.mic.endTime > Date.now()
                  ? GAME_CONSTANTS.JUMP_FORCE * 1.2 // Dikurangi dari 1.3 ke 1.2 untuk tidak terlalu tinggi
                  : GAME_CONSTANTS.JUMP_FORCE;
              // Set horizontal velocity relative to obstacle movement for better obstacle clearance
              newState.velocityX =
                GAME_CONSTANTS.HORIZONTAL_JUMP_SPEED - GAME_CONSTANTS.OBSTACLE_SPEED;
              newState.state = "jumping";
              newState.isOnRock = false;
              newState.jumpCount = 1;
              // Enable double jump only if mic power-up is active
              newState.hasDoubleJump =
                activePowerUps.mic && activePowerUps.mic.endTime > Date.now() ? true : false;
            }
            // Double jump: only available with mic power-up, while in air and double jump available
            else if (
              prev.state === "jumping" &&
              activePowerUps.mic &&
              activePowerUps.mic.endTime > Date.now() &&
              prev.hasDoubleJump &&
              prev.jumpCount === 1
            ) {
              newState.velocityY = GAME_CONSTANTS.DOUBLE_JUMP_FORCE * 0.9; // Mic power-up enhanced double jump (diturunkan lagi)
              newState.jumpCount = 2;
              newState.hasDoubleJump = false; // Consumed double jump
            }
            break;
          case "duck":
            if (prev.y >= groundYRef.current) {
              newState.state = "ducking";
            }
            break;
          case "normal":
            if (prev.y >= groundYRef.current) {
              newState.state = "running";
            }
            break;
          default:
            // Update physics
            newState.velocityY += GAME_CONSTANTS.GRAVITY;
            newState.y += newState.velocityY;

            // Handle horizontal movement during jump - keep player ahead of obstacles
            if (newState.state === "jumping" && newState.velocityX > 0) {
              // Move forward during jump to stay ahead of approaching obstacles
              newState.x += newState.velocityX;
              // Gradual horizontal slowdown but don't reverse
              newState.velocityX = Math.max(0, newState.velocityX * 0.95);
            } else if (newState.state !== "jumping") {
              // Only reset to center when not jumping and on ground
              newState.velocityX = 0;
              // Gradually return to center position when on ground
              if (Math.abs(newState.x - GAME_CONSTANTS.PLAYER_X_CENTER) > 5) {
                newState.x += (GAME_CONSTANTS.PLAYER_X_CENTER - newState.x) * 0.1;
              } else {
                newState.x = GAME_CONSTANTS.PLAYER_X_CENTER;
              }
            }

            // Check if player falls off screen (out of camera)
            if (newState.y > groundYRef.current + 100) {
              // Check current energy drinks using ref
              const currentEnergyDrinks = energyDrinksRef.current;

              if (currentEnergyDrinks <= 1) {
                // Show energy depleted modal when energy <= 1 (will become 0 after deduction)
                setTimeout(() => {
                  setEnergyDrinks((prevDrinks) => Math.max(0, prevDrinks - 1)); // Deduct energy first
                  setGameState("paused"); // Pause the game
                  setShowEnergyDepletedModal(true); // Show modal
                }, 0);
              } else {
                // Lose 1 energy drink but continue playing
                setTimeout(() => {
                  setEnergyDrinks((prevDrinks) => {
                    const newDrinks = prevDrinks - 1;
                    return Math.max(0, newDrinks);
                  });
                }, 0);
              }

              // Reset player position
              newState.x = GAME_CONSTANTS.PLAYER_X_CENTER;
              newState.y = groundYRef.current;
              newState.velocityY = 0;
              newState.velocityX = 0;
              newState.state = "running";
              newState.isOnRock = false;

              // Clear obstacles
              setObstacles([]);
            }

            // Check horizontal boundaries for teleport (responsive) - with energy loss
            const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
            const boundary = isMobile
              ? GAME_CONSTANTS.MOBILE_BOUNDARY
              : GAME_CONSTANTS.DESKTOP_BOUNDARY;

            if (newState.x < -boundary || newState.x > GAME_CONSTANTS.GAME_WIDTH + boundary) {
              // Check boundary collision cooldown to prevent double penalties
              const now = Date.now();
              if (now - collisionCooldownRef.current < 2000) {
                // Reset position without penalty during cooldown
                newState.x = GAME_CONSTANTS.PLAYER_X_CENTER;
                newState.y = groundYRef.current;
                newState.velocityY = 0;
                newState.velocityX = 0;
                newState.state = "running";
                newState.isOnRock = false;
              } else {
                // Player went out of bounds horizontally
                collisionCooldownRef.current = now;

                // Check current energy drinks using ref
                const currentEnergyDrinks = energyDrinksRef.current;

                if (currentEnergyDrinks <= 1) {
                  // Show energy depleted modal when energy <= 1 (will become 0 after deduction)
                  setTimeout(() => {
                    setEnergyDrinks((prevDrinks) => Math.max(0, prevDrinks - 1)); // Deduct energy first
                    setGameState("paused"); // Pause the game
                    setShowEnergyDepletedModal(true); // Show modal
                  }, 0);
                } else {
                  // Lose 1 energy drink but continue playing
                  setTimeout(() => {
                    setEnergyDrinks((prevDrinks) => {
                      const newDrinks = prevDrinks - 1;
                      return Math.max(0, newDrinks); // Don't go below 0
                    });
                  }, 0);
                }

                // Reset player position
                newState.x = GAME_CONSTANTS.PLAYER_X_CENTER;
                newState.y = groundYRef.current;
                newState.velocityY = 0;
                newState.velocityX = 0;
                newState.state = "running";
                newState.isOnRock = false;

                // Clear obstacles for fair reset
                setObstacles([]);
              }
            }

            // Enhanced rock collision detection (solid block behavior)
            let onRockPlatform = false;
            let blockedByRock = false;

            obstacles.forEach((obstacle) => {
              if (obstacle.type === OBSTACLE_TYPES.ROCK) {
                const playerSize = getResponsivePlayerSize();

                const playerLeft = newState.x;
                const playerRight = newState.x + playerSize.width;
                const playerTop = newState.y - 50;
                const playerBottom = newState.y - 50 + playerSize.height;

                const obstacleLeft = obstacle.x;
                const obstacleRight = obstacle.x + obstacle.width;
                const obstacleTop = obstacle.y;
                const obstacleBottom = obstacle.y + obstacle.height;

                // Check for any collision with rock
                const isColliding =
                  playerLeft < obstacleRight &&
                  playerRight > obstacleLeft &&
                  playerBottom > obstacleTop &&
                  playerTop < obstacleBottom;

                if (isColliding) {
                  // Prioritize landing on top of rock (coming from above)
                  if (
                    newState.velocityY >= 0 &&
                    playerTop <= obstacleTop + 10 &&
                    playerBottom > obstacleTop
                  ) {
                    // Land on top of rock - player tepat di atas rock
                    newState.y = obstacleTop; // Player bottom tepat di rock top
                    newState.velocityY = 0;
                    newState.isOnRock = true;
                    onRockPlatform = true;
                    if (newState.state === "jumping") {
                      newState.state = "running";
                      // Reset double jump when landing on rock
                      newState.jumpCount = 0;
                      newState.hasDoubleJump = false;
                    }
                  }
                  // Block horizontal movement (side collision)
                  else if (playerLeft < obstacleRight && playerRight > obstacleLeft) {
                    // Coming from the left side - block movement
                    if (newState.x < obstacle.x && newState.velocityX >= 0) {
                      newState.x = obstacleLeft - playerSize.width;
                      newState.velocityX = 0;
                      blockedByRock = true;
                    }
                    // Coming from the right side - block movement
                    else if (newState.x > obstacle.x && newState.velocityX <= 0) {
                      newState.x = obstacleRight;
                      newState.velocityX = 0;
                      blockedByRock = true;
                    }
                  }
                }
              }
            });

            // Ground collision - only if not on rock and not blocked by rock
            if (newState.y >= groundYRef.current && !onRockPlatform) {
              newState.y = groundYRef.current;
              newState.velocityY = 0;
              newState.isOnRock = false;
              if (newState.state === "jumping") {
                newState.state = "running";
                // Reset double jump when landing on ground
                newState.jumpCount = 0;
                newState.hasDoubleJump = false;
              }
              // Only return to center if not blocked by rock
              if (!blockedByRock) {
                // Gradual return to center
                if (Math.abs(newState.x - GAME_CONSTANTS.PLAYER_X_CENTER) > 5) {
                  newState.x += (GAME_CONSTANTS.PLAYER_X_CENTER - newState.x) * 0.2;
                } else {
                  newState.x = GAME_CONSTANTS.PLAYER_X_CENTER;
                }
                newState.velocityX = 0;
              }
            }

            // Update rock status - player stays on rock until they leave the platform
            if (newState.isOnRock && !onRockPlatform) {
              newState.isOnRock = false;
            }
            break;
        }

        return newState;
      });
    },
    [obstacles, activePowerUps, setEnergyDrinks],
  );

  const addObstacle = useCallback(() => {
    const types = Object.values(OBSTACLE_TYPES);
    const type = types[Math.floor(Math.random() * types.length)];

    const rockSize = getResponsiveObstacleSize("rock");
    const defaultSize = getResponsiveObstacleSize("default");

    // Variasi ketinggian berdasarkan tipe obstacle dengan responsive sizing
    let obstacleWidth, obstacleHeight, obstacleY;

    // Individual offset untuk setiap obstacle type
    const OBSTACLE_Y_OFFSETS = {
      ROCK: 0, // Rock tidak dikasih offset agar pas ukurannya
      NET: 40, // Net diturunkan 40px
      CANVAS: 35, // Canvas diturunkan 35px
      GOAL: 45, // Goal diturunkan 45px
    };

    if (type === OBSTACLE_TYPES.ROCK) {
      obstacleWidth = rockSize.width;
      obstacleHeight = rockSize.height;
      obstacleY = groundYRef.current - obstacleHeight + OBSTACLE_Y_OFFSETS.ROCK;
    } else if (type === OBSTACLE_TYPES.NET) {
      obstacleWidth = defaultSize.width * 0.6; // Kecilkan hitbox horizontal net untuk easier jumping
      obstacleHeight = defaultSize.height * 1.5; // Net tinggi untuk hitbox yang lebih besar
      obstacleY = groundYRef.current - obstacleHeight + OBSTACLE_Y_OFFSETS.NET;
    } else if (type === OBSTACLE_TYPES.CANVAS) {
      obstacleWidth = defaultSize.width;
      obstacleHeight = defaultSize.height * 1.6; // Naikin tinggi canvas biar lebih challenging tapi masih bisa duck + double jump
      obstacleY = groundYRef.current - obstacleHeight - 20; // Canvas nyatu tanah, hitbox di atas dengan posisi yang tepat
    } else {
      // GOAL - smaller horizontal hitbox
      obstacleWidth = defaultSize.width * 0.6; // Set sama dengan NET untuk konsistensi
      obstacleHeight = defaultSize.height * 1.5; // Gawang setinggi net tapi melayang (blm fix)
      obstacleY = groundYRef.current - obstacleHeight * 1.2 + OBSTACLE_Y_OFFSETS.GOAL; // Melayang seperti canvas, bisa duck di bawahnya
    }

    const obstacle = {
      id: Date.now(),
      type,
      x: GAME_CONSTANTS.GAME_WIDTH + 200, // Spawn lebih jauh dari layar
      y: obstacleY,
      width: obstacleWidth,
      height: obstacleHeight,
    };

    setObstacles((prev) => [...prev, obstacle]);
  }, []);

  const addCollectible = useCallback(() => {
    const collectibleSize = getResponsiveObstacleSize("rock"); // Use rock size as base for collectibles

    const collectible = {
      id: Date.now(),
      type: "torch",
      x: GAME_CONSTANTS.GAME_WIDTH,
      // Mix of player-level and elevated items: 30% player level, 70% elevated
      // Player level: groundYRef.current - 50 (player center), elevated: up to 80px higher
      y:
        Math.random() < 0.3
          ? groundYRef.current - 50
          : groundYRef.current - 50 - Math.random() * 80,
      width: 60, // Bigger hitbox for easier collection
      height: 60,
    };

    setCollectibles((prev) => [...prev, collectible]);
  }, []);

  const addPowerUp = useCallback(() => {
    const types = Object.values(POWER_UP_TYPES);
    const type = types[Math.floor(Math.random() * types.length)];

    const powerUpSize = getResponsiveObstacleSize("rock"); // Use rock size as base

    const powerUp = {
      id: Date.now(),
      type,
      x: GAME_CONSTANTS.GAME_WIDTH,
      // Mix of player-level and elevated power-ups: 25% player level, 75% elevated
      // Player level: groundYRef.current - 50 (player center), elevated: up to 60px higher
      y:
        Math.random() < 0.25
          ? groundYRef.current - 50
          : groundYRef.current - 50 - Math.random() * 60,
      width: 65, // Bigger hitbox for easier collection
      height: 65,
    };

    setPowerUps((prev) => [...prev, powerUp]);
  }, []);

  const updateObstacles = useCallback(() => {
    setObstacles((prev) => {
      const updated = prev
        .map((obstacle) => ({
          ...obstacle,
          x: obstacle.x - GAME_CONSTANTS.OBSTACLE_SPEED * gameSpeed,
        }))
        .filter((obstacle) => obstacle.x > -100);

      // Check collisions - debug collision detection
      updated.forEach((obstacle) => {
        if (obstacle.type !== OBSTACLE_TYPES.ROCK) {
          // Get responsive player size
          const playerSize = getResponsivePlayerSize();
          const playerWidth = playerSize.width;
          const playerHeight =
            player.state === "ducking" ? playerSize.height * 0.67 : playerSize.height;
          const playerLeft = player.x;
          const playerRight = player.x + playerWidth;
          const playerTop = player.y - 50;
          const playerBottom = player.y - 50 + playerHeight;

          // Calculate obstacle bounds
          const obstacleLeft = obstacle.x;
          const obstacleRight = obstacle.x + obstacle.width;
          const obstacleTop = obstacle.y;
          const obstacleBottom = obstacle.y + obstacle.height;

          // Check for collision (AABB collision detection)
          const isColliding =
            playerLeft < obstacleRight &&
            playerRight > obstacleLeft &&
            playerTop < obstacleBottom &&
            playerBottom > obstacleTop;

          if (isColliding) {
            // Check collision cooldown to prevent double hits
            const now = Date.now();
            if (now - collisionCooldownRef.current < 2000) {
              // Increase cooldown to 2 seconds
              return; // Skip collision if too recent
            }

            // Check if player can pass obstacle
            let canPass = false;
            if (obstacle.type === OBSTACLE_TYPES.NET && player.state === "jumping") canPass = true;
            if (obstacle.type === OBSTACLE_TYPES.CANVAS && player.state === "ducking")
              canPass = true;
            if (
              obstacle.type === OBSTACLE_TYPES.GOAL &&
              (player.state === "jumping" || player.state === "ducking")
            )
              canPass = true;

            if (!canPass) {
              // Set collision cooldown
              collisionCooldownRef.current = now;

              // Check current energy drinks using ref to avoid stale closure
              const currentEnergyDrinks = energyDrinksRef.current;

              if (currentEnergyDrinks <= 1) {
                // Show energy depleted modal when energy <= 1 (will become 0 after deduction)
                setTimeout(() => {
                  setEnergyDrinks((prevDrinks) => Math.max(0, prevDrinks - 1)); // Deduct energy first
                  setGameState("paused"); // Pause the game
                  setShowEnergyDepletedModal(true); // Show modal
                }, 0);
              } else {
                // Lose 1 energy drink but continue playing
                setTimeout(() => {
                  setEnergyDrinks((prevDrinks) => {
                    const newDrinks = prevDrinks - 1;
                    return Math.max(0, newDrinks); // Don't go below 0
                  });
                }, 0);
              }

              // Don't reset here - will be handled by game over state
            }
          }
        }
      });

      return updated;
    });
  }, [player, gameSpeed, setEnergyDrinks]); // Keep setEnergyDrinks but not energyDrinks

  const updateCollectibles = useCallback(() => {
    setCollectibles((prev) => {
      const updated = prev
        .map((collectible) => ({
          ...collectible,
          x:
            activePowerUps.brush && activePowerUps.brush.endTime > Date.now()
              ? Math.max(collectible.x - 10, player.x)
              : collectible.x - GAME_CONSTANTS.OBSTACLE_SPEED * gameSpeed,
        }))
        .filter((collectible) => collectible.x > -50);

      // Check collection - improved collision detection for ground-level items
      updated.forEach((collectible, index) => {
        // Calculate player bounds properly with responsive sizing
        const playerSize = getResponsivePlayerSize();
        const playerLeft = player.x;
        const playerRight = player.x + playerSize.width;
        const playerTop = player.y - 50; // Player top position
        const playerBottom = player.y; // Player bottom (ground level)

        // Calculate collectible bounds
        const collectibleLeft = collectible.x;
        const collectibleRight = collectible.x + collectible.width;
        const collectibleTop = collectible.y;
        const collectibleBottom = collectible.y + collectible.height;

        // AABB collision detection
        const isColliding =
          playerLeft < collectibleRight &&
          playerRight > collectibleLeft &&
          playerTop < collectibleBottom &&
          playerBottom > collectibleTop;

        if (isColliding) {
          // Check torch collection cooldown to prevent double collection
          const currentTime = Date.now();
          if (currentTime - torchCollectionCooldownRef.current < 500) {
            return; // Skip collection if too recent (500ms cooldown)
          }

          // Set torch collection cooldown
          torchCollectionCooldownRef.current = currentTime;

          // Check if racket power-up is still active using ref (explicit time check)
          const currentPowerUps = activePowerUpsRef.current;
          const isRacketActive =
            currentPowerUps.racket &&
            currentPowerUps.racket.endTime &&
            currentPowerUps.racket.endTime > currentTime;

          const torchValue = isRacketActive ? 2 : 1;

          // Defer state updates to avoid setState during render
          setTimeout(() => {
            setTorches((prev) => {
              return prev + torchValue;
            });
            setScore((prev) => prev + 10 * torchValue);
            setGameSpeed((prev) => Math.min(prev + 0.02, 10)); // Speed increase lebih lambat dan max lebih rendah

            setCollectibles((prevCollectibles) => prevCollectibles.filter((_, i) => i !== index));
          }, 0);
        }
      });

      return updated;
    });
  }, [player, gameSpeed, activePowerUps.brush, setGameSpeed, setScore, setTorches]);

  const updatePowerUps = useCallback(() => {
    setPowerUps((prev) => {
      const updated = prev
        .map((powerUp) => ({
          ...powerUp,
          x: powerUp.x - GAME_CONSTANTS.OBSTACLE_SPEED * gameSpeed,
        }))
        .filter((powerUp) => powerUp.x > -50);

      // Check collection - improved collision detection for ground-level power-ups
      updated.forEach((powerUp, index) => {
        // Calculate player bounds properly with responsive sizing
        const playerSize = getResponsivePlayerSize();
        const playerLeft = player.x;
        const playerRight = player.x + playerSize.width;
        const playerTop = player.y - 50; // Player top position
        const playerBottom = player.y; // Player bottom (ground level)

        // Calculate power-up bounds
        const powerUpLeft = powerUp.x;
        const powerUpRight = powerUp.x + powerUp.width;
        const powerUpTop = powerUp.y;
        const powerUpBottom = powerUp.y + powerUp.height;

        // AABB collision detection
        const isColliding =
          playerLeft < powerUpRight &&
          playerRight > powerUpLeft &&
          playerTop < powerUpBottom &&
          playerBottom > powerUpTop;

        if (isColliding) {
          const endTime = Date.now() + 5000; // 5 seconds duration
          setActivePowerUps((prev) => {
            const newPowerUps = {
              ...prev,
              [powerUp.type]: { endTime: endTime },
            };
            // Update ref immediately
            activePowerUpsRef.current = newPowerUps;
            return newPowerUps;
          });

          if (powerUp.type === POWER_UP_TYPES.ARROW) {
            setObstacles([]);
          }

          setPowerUps((prevPowerUps) => prevPowerUps.filter((_, i) => i !== index));
        }
      });

      return updated;
    });
  }, [player, gameSpeed]);

  const resetGame = useCallback(() => {
    // Check if player has energy drinks before starting
    const currentEnergyDrinks = energyDrinksRef.current;

    if (currentEnergyDrinks <= 0) {
      // No energy left - show energy depleted modal instead of starting game
      setShowEnergyDepletedModal(true);
      setGameState("paused");
      return; // Don't start the game
    }

    setGameState("playing");
    setScore(0);

    // Check if returning from minigame - restore torches if available using secure storage
    const gameProgress = secureStorage.getGameProgress();

    if (gameProgress && gameProgress.torches !== undefined) {
      setTorches(gameProgress.torches);
      secureStorage.clearGameProgress();
    } else {
      // Only reset torches to 0 if not returning from minigame
      setTorches(0);
    }

    // Don't reset energyDrinks - keep current value from localStorage/minigame
    setGameSpeed(1);
    setPlayer({
      x: GAME_CONSTANTS.PLAYER_X_START, // Reset ke start position (kiri)
      y: groundYRef.current, // Use current ground Y from ref
      velocityY: 0,
      velocityX: 0, // Reset horizontal velocity
      state: "running",
      isOnRock: false,
    });
    setObstacles([]);
    setCollectibles([]);
    setPowerUps([]);
    setActivePowerUps({});
    activePowerUpsRef.current = {}; // Reset power-ups ref
    setBackgroundSpeed(2);
    chaserRef.current = {
      x: GAME_CONSTANTS.PLAYER_X_START - 150,
      y: groundYRef.current, // Use current ground Y from ref
      visible: true,
    };
    gameTimeRef.current = 0;
    collisionCooldownRef.current = 0; // Reset collision cooldown
    torchCollectionCooldownRef.current = 0; // Reset torch collection cooldown

    // Hide chaser after 5 seconds
    setTimeout(() => {
      chaserRef.current.visible = false;
    }, 5000);
  }, [setGameSpeed, setScore, setTorches]);

  const pauseGame = useCallback(() => {
    setGameState("paused");
  }, []);

  const resumeGame = useCallback(() => {
    setGameState("playing");
  }, []);

  const setGameOver = useCallback(() => {
    setGameState("gameOver");
  }, []);

  const backToMenu = useCallback(() => {
    setGameState("menu");
  }, []);

  const handleEnergyDepletedMinigame = useCallback(() => {
    setShowEnergyDepletedModal(false);
    // Navigate to minigame will be handled by the component
    window.location.href = "/2025/porsenigama/permainan/minigame";
  }, []);

  const handleEnergyDepletedGameOver = useCallback(() => {
    setShowEnergyDepletedModal(false);
    setObstacles([]); // Clear obstacles
    setCollectibles([]);
    setPowerUps([]);
    setActivePowerUps({});
    // Reset game state to menu after cleanup
    setGameState("menu");
  }, []);

  const restartGameFromMinigame = useCallback(() => {
    // Check energy drinks when returning from minigame
    const currentEnergyDrinks = energyDrinksRef.current;

    if (currentEnergyDrinks <= 0) {
      // No energy left - show energy depleted modal
      setShowEnergyDepletedModal(true);
      setGameState("paused");
    } else {
      // Energy available - go back to menu
      setGameState("menu");
    }
  }, []);

  return {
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
    chaser: chaserRef.current,
    showEnergyDepletedModal,
    updatePlayer,
    addObstacle,
    addCollectible,
    addPowerUp,
    updateObstacles,
    updateCollectibles,
    updatePowerUps,
    resetGame,
    pauseGame,
    resumeGame,
    setGameOver,
    backToMenu,
    handleEnergyDepletedMinigame,
    handleEnergyDepletedGameOver,
    restartGameFromMinigame,
  };
}
