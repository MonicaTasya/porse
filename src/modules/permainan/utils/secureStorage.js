// modules/permainan/utils/secureStorage.js
"use client";

// Enhanced encoding/decoding with checksum validation
const SALT = "porsenigama2025_energy_salt";
const TORCH_RATE_LIMIT = 10; // Max torches per interval
const RATE_LIMIT_INTERVAL = 500; // ms

// Generate checksum from value and timestamp
const generateChecksum = (value, timestamp) => {
  const data = `${value}_${timestamp}_${SALT}`;
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
};

const encodeValue = (value, previousTimestamp = null) => {
  try {
    const timestamp = Date.now();
    const checksum = generateChecksum(value, timestamp);
    const str = JSON.stringify({
      v: value,
      t: timestamp,
      s: SALT,
      c: checksum,
      pt: previousTimestamp, // previous timestamp for rate limiting
    });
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

    // Validate checksum
    const expectedChecksum = generateChecksum(parsed.v, parsed.t);
    if (parsed.c !== expectedChecksum) {
      return defaultValue;
    }

    // Extra validation - reject obviously tampered values
    if (parsed.v < 0 || parsed.v > 10 || !Number.isInteger(parsed.v)) {
      return defaultValue;
    }

    return parsed;
  } catch {
    return defaultValue;
  }
};

// Validate torch rate limiting
const validateTorchRate = (currentTorches, previousData) => {
  if (!previousData || typeof previousData !== "object") return true;

  const currentTime = Date.now();
  const timeDiff = currentTime - (previousData.t || 0);
  const torchDiff = currentTorches - (previousData.v || 0);

  // If time difference is less than interval, check torch increase
  if (timeDiff < RATE_LIMIT_INTERVAL && torchDiff > TORCH_RATE_LIMIT) {
    return false;
  }

  return true;
};

// Secure localStorage functions
export const secureStorage = {
  setEnergyDrinks: (value) => {
    const validatedValue = Math.min(Math.max(value, 0), 5);

    // Get previous value for additional validation
    const previousEncoded = localStorage.getItem("energyDrinks");
    const previousData = previousEncoded
      ? decodeValue(previousEncoded, { v: 5, t: Date.now() })
      : null;

    const previousTimestamp =
      previousData && typeof previousData === "object" ? previousData.t : null;

    const encoded = encodeValue(validatedValue, previousTimestamp);
    if (encoded) {
      localStorage.setItem("energyDrinks", encoded);
    }
  },

  getEnergyDrinks: () => {
    const encoded = localStorage.getItem("energyDrinks");
    const decoded = decodeValue(encoded, { v: 5, t: Date.now() });

    // If decoding failed or returned default, return 5
    if (typeof decoded === "number") return decoded;
    return typeof decoded === "object" && decoded.v !== undefined ? decoded.v : 5;
  },

  // Game progress with rate limiting and enhanced security
  setGameProgress: (torches) => {
    // Get previous progress for rate limiting
    const previousEncoded = localStorage.getItem("gameInProgress");
    const previousData = previousEncoded ? decodeGameProgress(previousEncoded) : null;

    // Validate rate limiting
    if (previousData && !validateTorchRate(torches, previousData)) {
      // Reset to previous valid value
      return false;
    }

    const timestamp = Date.now();
    const checksum = generateChecksum(torches, timestamp);

    // Enhanced data structure with double encoding
    const data = {
      v: torches, // Use 'v' like energy drinks
      t: timestamp,
      c: checksum,
      s: SALT,
      pt: previousData ? previousData.t : null, // previous timestamp
    };

    // Use same encoding as energy drinks: JSON -> base64 -> reverse
    const encoded = btoa(JSON.stringify(data)).split("").reverse().join("");
    localStorage.setItem("gameInProgress", encoded);
    return true;
  },

  getGameProgress: () => {
    const encoded = localStorage.getItem("gameInProgress");
    return decodeGameProgress(encoded);
  },

  clearGameProgress: () => {
    localStorage.removeItem("gameInProgress");
  },
};

// Helper function to decode game progress with enhanced validation
const decodeGameProgress = (encoded) => {
  try {
    if (!encoded) return null;

    // Reverse the string and decode from base64
    const str = atob(encoded.split("").reverse().join(""));
    const parsed = JSON.parse(str);

    // Validate structure (new format with 'v' and 'c')
    if (parsed.v === undefined || !parsed.t || !parsed.c || parsed.s !== SALT) {
      return null;
    }

    // Validate checksum
    const expectedChecksum = generateChecksum(parsed.v, parsed.t);
    if (parsed.c !== expectedChecksum) {
      return null;
    }

    // Validate torch value is reasonable (max 10000)
    if (parsed.v < 0 || parsed.v > 10000 || !Number.isInteger(parsed.v)) {
      return null;
    }

    // Validate timestamp is not in the future
    if (parsed.t > Date.now() + 1000) {
      return null;
    }

    // Return in format expected by other functions
    return {
      torches: parsed.v,
      timestamp: parsed.t,
      v: parsed.v, // For rate limiting
      t: parsed.t, // For rate limiting
    };
  } catch (error) {
    return null;
  }
};
