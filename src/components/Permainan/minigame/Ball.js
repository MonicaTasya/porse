/* eslint-disable react/prop-types */
//maaf kak argy aku stress jadi disable dulu ya 🙏
"use client";
import { createContext, useContext, useState } from "react";

const BallContext = createContext();

export function BallProvider({ children }) {
  const [ball, setBall] = useState({
    x: 0,
    y: 0,
    angle: 0,
    isShot: false,
  });

  return <BallContext.Provider value={{ ball, setBall }}>{children}</BallContext.Provider>;
}

export function useBall() {
  const context = useContext(BallContext);
  if (!context) {
    throw new Error("useBall must be used within a BallProvider");
  }
  return context;
}
