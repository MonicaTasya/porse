/* eslint-disable react/prop-types */
//maaf kak argy aku stress jadi disable dulu ya 🙏
"use client";
import { createContext, useContext, useRef, useState, useCallback } from "react";

const BallContext = createContext();

export function BallProvider({ children }) {
  const [ball, setBall] = useState({
    x: 0,
    y: 0,
    angle: 0,
    isShot: false,
  });

  const [hitGamelanId, setHitGamelanId] = useState(null);
  const [hitConfirmationId, setHitConfirmationId] = useState(null);
  const [isFrozen, setIsFrozen] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Generate a pattern of 3 colored gamelans
  const generatePattern = useCallback(() => {
    const pattern = [];
    for (let i = 0; i < 3; i++) {
      pattern.push(Math.floor(Math.random() * 3) + 1);
    }
    return pattern;
  }, []);

  const [targetPattern, setTargetPattern] = useState(() => {
    const pattern = [];
    for (let i = 0; i < 3; i++) {
      pattern.push(Math.floor(Math.random() * 3) + 1);
    }
    return pattern;
  });
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [patternId, setPatternId] = useState(0); // Add pattern ID to track changes
  const [targetGamelanId, setTargetGamelanId] = useState(() => {
    return Math.floor(Math.random() * 3) + 1;
  });

  return (
    <BallContext.Provider
      value={{
        ball,
        setBall,
        hitGamelanId,
        setHitGamelanId,
        targetGamelanId,
        setTargetGamelanId,
        targetPattern,
        setTargetPattern: useCallback(
          (pattern) => {
            setTargetPattern(pattern || generatePattern());
            setCurrentTargetIndex(0);
            setPatternId((prev) => prev + 1); // Increment pattern ID to trigger updates
          },
          [generatePattern],
        ),
        currentTargetIndex,
        setCurrentTargetIndex,
        patternId,
        hitConfirmationId,
        setHitConfirmationId,
        gameStarted,
        setGameStarted,
        isFrozen,
        setIsFrozen,
      }}
    >
      {children}
    </BallContext.Provider>
  );
}

export function useBall() {
  const context = useContext(BallContext);
  if (!context) {
    throw new Error("useBall must be used within a BallProvider");
  }
  return context;
}
