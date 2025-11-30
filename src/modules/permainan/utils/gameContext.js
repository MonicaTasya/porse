// modules/permainan/utils/gameContext.js
"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";

const GameContext = createContext(null);

// Simple encoding/decoding for localStorage values
const SALT = "porsenigama2025_energy_salt";
const encodeValue = (value) => {
  try {
    const str = JSON.stringify({ v: value, t: Date.now(), s: SALT });
    return btoa(str).split("").reverse().join(""); // Base64 + reverse
  } catch {
    return null;
  }
};

const decodeValue = (encoded, defaultValue) => {
  try {
    if (!encoded) return defaultValue;
    const str = atob(encoded.split("").reverse().join(""));
    const parsed = JSON.parse(str);

    // Validate structure and salt
    if (parsed.s !== SALT || typeof parsed.v !== "number") {
      return defaultValue;
    }

    // Extra validation - reject obviously tampered values
    if (parsed.v < 0 || parsed.v > 10 || !Number.isInteger(parsed.v)) {
      return defaultValue;
    }

    return parsed.v;
  } catch {
    return defaultValue;
  }
};

export function GameProvider({ children }) {
  const [loaded, setLoaded] = useState(false);

  const [energyDrinks, _setEnergyDrinks] = useState(5);
  const [torches, setTorches] = useState(0);
  const [score, setScore] = useState(0);

  // Wrapper for setEnergyDrinks with validation
  const setEnergyDrinks = useCallback((value) => {
    if (typeof value === "function") {
      // Handle function updates like setEnergyDrinks(prev => prev + 1)
      _setEnergyDrinks((prev) => {
        const newValue = value(prev);
        return Math.min(Math.max(newValue, 0), 5); // Clamp between 0 and 5
      });
    } else {
      // Handle direct value updates like setEnergyDrinks(3)
      const validatedValue = Math.min(Math.max(value, 0), 5);
      _setEnergyDrinks(validatedValue);
    }
  }, []);

  // Hydrate dari localStorage saat mount
  useEffect(() => {
    try {
      // Clean up any corrupted localStorage data first
      const cleanupCorruptedData = (key, defaultValue, useEncoding = false) => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            if (useEncoding) {
              // Try to decode encoded value
              const decoded = decodeValue(item, defaultValue);
              return decoded;
            } else {
              // Handle legacy plain JSON values
              const parsed = JSON.parse(item);
              // If it's a useLocalStorage object, extract the value and clean it up
              if (typeof parsed === "object" && parsed.value !== undefined) {
                localStorage.setItem(key, JSON.stringify(parsed.value));
                return parsed.value;
              }
              return parsed;
            }
          }
          return defaultValue;
        } catch {
          localStorage.removeItem(key);
          return defaultValue;
        }
      };

      // Clean and get values with maximum limits
      const cleanEd = Math.min(cleanupCorruptedData("energyDrinks", 5, true), 5); // Max 5 energy drinks, encoded
      const cleanT = cleanupCorruptedData("torches", 0);
      const cleanS = cleanupCorruptedData("score", 0);

      setEnergyDrinks(cleanEd);
      setTorches(cleanT);
      setScore(cleanS);
    } catch (e) {
      // Silent fail
    } finally {
      setLoaded(true);
    }
  }, [setEnergyDrinks]);

  // Persist tiap berubah (setelah loaded)
  useEffect(() => {
    if (loaded) {
      // Ensure energy drinks never exceed 5
      const validatedEnergyDrinks = Math.min(Math.max(energyDrinks, 0), 5);

      // Encode energy drinks for security
      const encodedEnergyDrinks = encodeValue(validatedEnergyDrinks);
      if (encodedEnergyDrinks) {
        localStorage.setItem("energyDrinks", encodedEnergyDrinks);
      }
    }
  }, [loaded, energyDrinks]);
  useEffect(() => {
    if (loaded) localStorage.setItem("torches", JSON.stringify(torches));
  }, [loaded, torches]);
  useEffect(() => {
    if (loaded) localStorage.setItem("score", JSON.stringify(score));
  }, [loaded, score]);

  // Force save function for immediate localStorage update
  const forceSave = () => {
    if (loaded) {
      const validatedEnergyDrinks = Math.min(Math.max(energyDrinks, 0), 5);
      const encodedEnergyDrinks = encodeValue(validatedEnergyDrinks);
      if (encodedEnergyDrinks) {
        localStorage.setItem("energyDrinks", encodedEnergyDrinks);
      }
      localStorage.setItem("torches", JSON.stringify(torches));
      localStorage.setItem("score", JSON.stringify(score));
    }
  };

  return (
    <GameContext.Provider
      value={{
        loaded,
        energyDrinks,
        setEnergyDrinks,
        torches,
        setTorches,
        score,
        setScore,
        forceSave,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

GameProvider.propTypes = { children: PropTypes.node.isRequired };

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
