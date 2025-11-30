"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import PropTypes from "prop-types";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";

export default function Player({
  x,
  y,
  state,
  isOnRock,
  hasDoubleJump,
  jumpCount,
  activePowerUps,
}) {
  const [selectedAvatar] = useLocalStorage("selectedAvatar", "pa");
  const [walkFrame, setWalkFrame] = useState(1); // For walking animation

  // Walking animation timer
  useEffect(() => {
    if (state === "running") {
      const walkTimer = setInterval(() => {
        setWalkFrame((prev) => (prev === 1 ? 2 : 1));
      }, 300); // Change frame every (300)ms

      return () => clearInterval(walkTimer);
    }
  }, [state]);

  const getPlayerImage = () => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    // Use selectedAvatar from localStorage (pa or ps), default use "pa"
    const avatarPrefix = selectedAvatar || "pa";

    const imagePath = (() => {
      switch (state) {
        case "jumping":
          return `${basePath}/assets/permainan/player/${avatarPrefix}-jump.webp`;
        case "ducking":
          return `${basePath}/assets/permainan/player/${avatarPrefix}-slide.webp`;
        case "running":
          return `${basePath}/assets/permainan/player/${avatarPrefix}-walk${walkFrame}.webp`;
        default:
          return `${basePath}/assets/permainan/player/${avatarPrefix}-still.webp`;
      }
    })();
    return imagePath;
  };

  // Framer Motion variants for different states (belum terlalu optimal)
  const playerVariants = {
    running: {
      scale: 1.0,
      rotateX: 0,
      rotateZ: 0,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
    jumping: {
      scale: 1.15,
      rotateX: -15,
      rotateZ: 3,
      y:
        jumpCount === 2 && activePowerUps?.mic && activePowerUps.mic.endTime > Date.now()
          ? -20
          : -12, // visual for double jump
      x: 5, // slight forward movement saat jump
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 12,
        duration: 0.6,
      },
    },
    ducking: {
      scale: 0.8,
      y: 16,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 20,
      },
    },
  };

  // Jump trail effect (ini pas double jump)
  const jumpTrailVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 0.8,
      scale: 1.2,
      y: -30,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };
  return (
    <motion.div
      className="absolute z-10"
      style={{
        left: `${x}px`,
        top: `${y - 50}px`,
      }}
      variants={playerVariants}
      animate={state}
      initial="running"
    >
      {/* Responsive container */}
      <div className="h-[90px] w-[90px] sm:h-[70px] sm:w-[70px]">
        {/* Hitbox Visual - bg-green-500 (smaller) */}
        {/* <div
          className="absolute z-0 border-2 border-green-500 bg-green-500/30"
          style={{
            width: "60px",
            height: state === "ducking" ? "40px" : "60px", // 67% height when ducking
            top: state === "ducking" ? "20px" : "5px",
            left: "5px", // Center the smaller hitbox
          }}
        /> */}

        {/* Player Image */}
        <Image
          src={getPlayerImage()}
          alt={`Player ${state}`}
          width={90}
          height={90}
          className="relative z-10 h-full w-full object-contain"
          unoptimized
        />
      </div>

      {/* Jump trail effect */}
      {state === "jumping" && (
        <motion.div
          className="absolute h-6 w-6 rounded-full bg-yellow-300 opacity-60"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: -1,
          }}
          variants={jumpTrailVariants}
          initial="hidden"
          animate="visible"
          key={`trail-${Date.now()}`}
        />
      )}

      {/* ini shadow buat testing aslinya itu posisi player dimana */}
      <motion.div
        className="absolute rounded-full bg-black"
        style={{
          bottom: isOnRock ? "-70px" : "-70px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        animate={{
          width: state === "jumping" ? "12px" : "16px",
          height: "3px",
          opacity: state === "jumping" ? 0.15 : 0.4,
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}

Player.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  state: PropTypes.oneOf(["running", "jumping", "ducking"]).isRequired,
  isOnRock: PropTypes.bool,
  hasDoubleJump: PropTypes.bool,
  jumpCount: PropTypes.number,
  activePowerUps: PropTypes.object,
};
