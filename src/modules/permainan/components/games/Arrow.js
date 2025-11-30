/* eslint-disable react/prop-types */
//maaf kak argy aku stress jadi disable dulu ya 🙏 (2)
"use client";
import { useEffect, useRef, useState, useCallback, use } from "react";
import { MoveUp } from "lucide-react";
import { motion } from "framer-motion";
import { isHit } from "@/modules/permainan/utils/isHit";
import { useBall } from "@/modules/permainan/components/games/Ball";
import PopUpModal from "@/modules/permainan/components/games/PopUpModal";
import Image from "next/image";
import { useGame } from "../../utils/gameContext";

function Arrow({ gamelanRefs, onShoot }) {
  const {
    ball,
    setBall,
    setHitGamelanId,
    setHitConfirmationId,
    setTargetGamelanId,
    targetGamelanId,
    targetPattern,
    setTargetPattern,
    currentTargetIndex,
    setCurrentTargetIndex,
    gameStarted,
    setGameStarted,
    isFrozen,
  } = useBall();
  const speedRef = useRef(25);
  const [angle, setAngle] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hasHit, setHasHit] = useState(false);
  const movementIntervalRef = useRef();
  const angleIntervalRef = useRef();
  const [hidden, setHidden] = useState(false);
  const ballRef = useRef(null);
  const [isCorrect, setIsCorrect] = useState();
  const [patternCompleted, setPatternCompleted] = useState(false);
  const { energyDrinks, setEnergyDrinks } = useGame();
  const [showPopup, setShowPopup] = useState(true);
  const [popupMessage, setPopupMessage] = useState(
    "Bantu Porchi untuk mendapatkan Energy Drink! Tekan spasi atau tap layar untuk menembakkan panah ke gamelan sesuai pola yang ditunjukkan.",
  );
  const [state, setState] = useState("start");
  const [gameEnded, setGameEnded] = useState(false);

  // Reset with new pattern (for wrong hits or pattern completion)
  const resetWithNewPattern = useCallback(() => {
    setBall({ x: 0, y: 0, angle: 0, isShot: false });
    setAngle(0);
    setDirection(1);
    setHasHit(false);
    setHidden(false);
    setHitGamelanId(null);
    setHitConfirmationId(null);

    // Generate new pattern of 3 gamelans
    const newPattern = [];
    for (let i = 0; i < 3; i++) {
      newPattern.push(Math.floor(Math.random() * 3) + 1);
    }
    setTargetPattern(newPattern);
    setCurrentTargetIndex(0);
    setTargetGamelanId(newPattern[0]); // Set first target in the pattern

    speedRef.current = 25;
  }, [
    setBall,
    setHitGamelanId,
    setHitConfirmationId,
    setTargetGamelanId,
    setTargetPattern,
    setCurrentTargetIndex,
  ]);

  // Reset ball position only (for continuing within same pattern)
  const resetBallOnly = useCallback(() => {
    setBall({ x: 0, y: 0, angle: 0, isShot: false });
    setAngle(0);
    setDirection(1);
    setHasHit(false);
    setHidden(false);
    setHitGamelanId(null);
    setHitConfirmationId(null);
    speedRef.current = 25;
  }, [setBall, setHitGamelanId, setHitConfirmationId]);

  // Backward compatibility - use resetWithNewPattern as default
  const reset = resetWithNewPattern;

  const stop = useCallback(() => {
    speedRef.current = 0;
    if (movementIntervalRef.current) {
      clearInterval(movementIntervalRef.current);
    }
  }, []);

  // pnaah gerak
  useEffect(() => {
    if (ball.isShot || isFrozen || !gameStarted || gameEnded) return;

    angleIntervalRef.current = setInterval(() => {
      setAngle((prev) => {
        let newAngle = prev + direction * 2;
        if (newAngle >= 30) {
          setDirection(-1);
          newAngle = 30;
        } else if (newAngle <= -30) {
          setDirection(1);
          newAngle = -30;
        }
        return newAngle;
      });
    }, 60);

    return () => {
      if (angleIntervalRef.current) {
        clearInterval(angleIntervalRef.current);
      }
    };
  }, [direction, ball.isShot, isFrozen, gameStarted, gameEnded]);

  // space bar biar shoot (desktop) & click/tap for mobile
  const handleShoot = useCallback(() => {
    if (!ball.isShot && !isFrozen && gameStarted && !gameEnded) {
      setBall((prev) => ({
        ...prev,
        angle: angle,
        isShot: true,
      }));
    }
  }, [ball.isShot, isFrozen, gameStarted, gameEnded, angle, setBall]);

  // Expose handleShoot to parent via onShoot prop
  useEffect(() => {
    if (onShoot) {
      onShoot.current = handleShoot;
    }
  }, [handleShoot, onShoot]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleShoot();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleShoot]);

  // bola tuing, pake intervalref BISMILLAH ALLAHUAKBAR AYO YUK BISA YUK JANGAN ERROR
  useEffect(() => {
    if (!ball.isShot || hasHit || isFrozen || gameEnded) return;

    movementIntervalRef.current = setInterval(() => {
      setBall((prev) => {
        const radians = (prev.angle * Math.PI) / 180;
        const newX = prev.x + speedRef.current * Math.sin(radians);
        const newY = prev.y - speedRef.current * Math.cos(radians);

        // // kalo keluar
        // if (newX < -200 || newX > 200 || newY < -750) {
        //   return prev;
        // }
        return { ...prev, x: newX, y: newY };
      });
    }, 30);

    return () => {
      if (movementIntervalRef.current) {
        clearInterval(movementIntervalRef.current);
      }
    };
  }, [ball.isShot, setBall, hasHit, stop, isFrozen, gameEnded]);

  // collision check
  useEffect(() => {
    if (!ball.isShot || hasHit || gameEnded) return;

    //kalo keluar
    if (ball.x < -300 || ball.x > 300 || ball.y < -750) {
      setHasHit(true);
      setHidden(true);
      setIsCorrect(false);
      setTimeout(() => {
        resetWithNewPattern();
      }, 1500);
      return;
    }

    const hitResult = isHit(ballRef, gamelanRefs);

    //kalo kena
    const ballRect = ballRef.current?.getBoundingClientRect();
    if (!ballRect) return;

    gamelanRefs.current.forEach((gamelanEl, idx) => {
      if (!gamelanEl) return;
      const gamelanRect = gamelanEl.getBoundingClientRect();

      const isColliding =
        ballRect.left < gamelanRect.right &&
        ballRect.right > gamelanRect.left &&
        ballRect.top < gamelanRect.bottom &&
        ballRect.bottom > gamelanRect.top;

      if (isColliding) {
        setHasHit(true);
        stop();
      }
    });

    if (hitResult) {
      const id = parseInt(hitResult.replace("gamelan", ""), 10);

      // Set hit confirmation immediately for visual feedback
      setHitConfirmationId(id);
      setHasHit(true);
      stop();

      // Clear hit confirmation after 500ms
      setTimeout(() => {
        setHitConfirmationId(null);
      }, 500);

      if (id === targetGamelanId) {
        // Correct target hit
        const nextIndex = currentTargetIndex + 1;

        if (nextIndex < targetPattern.length) {
          // Move to next target in pattern (don't reward yet)
          setCurrentTargetIndex(nextIndex);
          setTargetGamelanId(targetPattern[nextIndex]);
          // Don't set isCorrect here - just continue to next target

          setTimeout(() => {
            resetBallOnly();
          }, 1000);
        } else {
          // Pattern completed successfully - continue to next round!
          setPatternCompleted(true);

          setTimeout(() => {
            resetWithNewPattern(); // Start new round with new pattern
            setPatternCompleted(false);
          }, 1000);
        }
      } else {
        // Wrong target hit - generate new pattern
        setIsCorrect(false);
        setTimeout(() => {
          resetWithNewPattern();
        }, 1500);
      }
    }
  }, [
    reset,
    resetWithNewPattern,
    resetBallOnly,
    ball.x,
    ball.y,
    ball.isShot,
    hasHit,
    stop,
    ballRef,
    gamelanRefs,
    setHitGamelanId,
    setHitConfirmationId,
    targetGamelanId,
    isCorrect,
    currentTargetIndex,
    targetPattern,
    setCurrentTargetIndex,
    setTargetGamelanId,
    setPatternCompleted,
    gameEnded,
  ]);

  // Handle pattern completion rewards
  useEffect(() => {
    if (patternCompleted === true && !gameEnded) {
      setEnergyDrinks((prev) => Math.min(prev + 1, 5)); // Max 5 energy drinks
    }
  }, [patternCompleted, setEnergyDrinks, gameEnded]);

  //clear interval
  useEffect(() => {
    return () => {
      if (movementIntervalRef.current) {
        clearInterval(movementIntervalRef.current);
      }
      if (angleIntervalRef.current) {
        clearInterval(angleIntervalRef.current);
      }
    };
  }, []);

  const ballVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  useEffect(() => {
    if (!gameStarted && !gameEnded) {
      setState("start");
    }
  }, [gameStarted, gameEnded]);

  // Trigger pattern display when game starts
  useEffect(() => {
    if (gameStarted && currentTargetIndex === 0) {
      // Force pattern update to trigger blink sequence
      const currentPattern = targetPattern;
      setTargetPattern(currentPattern);
    }
  }, [gameStarted, currentTargetIndex, targetPattern, setTargetPattern]);

  const handleClosePopup = () => {
    setShowPopup(false);
    if (state === "start" && !gameStarted) {
      setGameStarted(true);
    }
  };

  return (
    <div className="items-between flex h-full cursor-pointer justify-center">
      <MoveUp
        className="absolute bottom-0 h-40 w-40 text-purple-500"
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: "bottom center",
        }}
      />

      <motion.div
        ref={ballRef}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        variants={ballVariants}
        style={{ x: ball.x, y: ball.y }}
        transition={{ type: "tween", duration: 0.1 }}
        className="absolute bottom-0"
      >
        <Image
          src="/2025/porsenigama/assets/permainan/minigames/bola.webp"
          alt="Ball"
          height={40}
          width={40}
        />
      </motion.div>
      {showPopup && <PopUpModal state={state} message={popupMessage} onClose={handleClosePopup} />}
    </div>
  );
}

export default Arrow;
