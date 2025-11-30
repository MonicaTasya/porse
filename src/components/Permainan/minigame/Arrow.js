//Arrow.js - Fixed version with setInterval
"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { MoveUp } from "lucide-react";
import { motion } from "motion/react";
import { isHit } from "@/utils/hooks/isHit";
import { useBall } from "@/components/Permainan/minigame/Ball";

function Arrow() {
  const { ball, setBall } = useBall();
  const speedRef = useRef(25);
  const [angle, setAngle] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hasHit, setHasHit] = useState(false);
  const movementIntervalRef = useRef();
  const angleIntervalRef = useRef();

  const reset = useCallback(() => {
    setBall({ x: 0, y: 0, angle: 0, isShot: false });
    setAngle(0);
    setDirection(1);
    setHasHit(false);
    speedRef.current = 25;
    console.log("Reset game");
  }, [setBall]);

  const stop = useCallback(() => {
    speedRef.current = 0;
    if (movementIntervalRef.current) {
      clearInterval(movementIntervalRef.current);
    }
  }, []);

  // pnaah gerak
  useEffect(() => {
    if (ball.isShot) return;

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
  }, [direction, ball.isShot]);

  // space bar biar shoot
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && !ball.isShot) {
        e.preventDefault();
        setBall((prev) => ({
          ...prev,
          angle: angle,
          isShot: true,
        }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [angle, ball.isShot, setBall]);

  // bola tuing, pake intervalref BISMILLAH ALLAHUAKBAR AYO YUK BISA YUK JANGAN ERROR
  useEffect(() => {
    if (!ball.isShot || hasHit) return;

    movementIntervalRef.current = setInterval(() => {
      setBall((prev) => {
        const radians = (prev.angle * Math.PI) / 180;
        const newX = prev.x + speedRef.current * Math.sin(radians);
        const newY = prev.y - speedRef.current * Math.cos(radians);

        // kalo keluar
        if (newX < -200 || newX > 200 || newY < -750) {
          return prev;
        }
        return { ...prev, x: newX, y: newY };
      });
    }, 30);

    return () => {
      if (movementIntervalRef.current) {
        clearInterval(movementIntervalRef.current);
      }
    };
  }, [ball.isShot, setBall, hasHit, stop]);

  useEffect(() => {
    if (!ball.isShot || hasHit) return;

    if (ball.x < -200 || ball.x > 200 || ball.y < -750) {
      console.log("STOP by out of area");
      setHasHit(true);
      stop();
      return;
    }

    const hitResult = isHit(ball);
    if (hitResult) {
      console.log(`Hit detected: ${hitResult}`);
      setHasHit(true);
      stop();
    }
  }, [ball.x, ball.y, ball.isShot, hasHit, stop, ball]);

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

  return (
    <div className="items-between flex h-full justify-center">
      <MoveUp
        className="absolute bottom-0 h-40 w-40 text-purple-500"
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: "bottom center",
        }}
      />

      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: ball.x, y: ball.y }}
        transition={{ type: "tween", duration: 0.1 }}
        className="absolute bottom-0 h-10 w-10 rounded-full bg-amber-50"
      />

      <div className="absolute bottom-10 flex gap-4">
        <button
          className="border-2 border-amber-50 px-4 py-2 text-amber-50 hover:bg-amber-50 hover:text-black"
          onClick={reset}
        >
          Reset
        </button>
        <button
          className="border-2 border-amber-50 px-4 py-2 text-amber-50 hover:bg-amber-50 hover:text-black"
          onClick={stop}
        >
          Stop
        </button>
      </div>
    </div>
  );
}

export default Arrow;
