"use client";
import { secureStorage } from "./secureStorage";

// Utility functions for minigame success communication
export const addEnergyDrinkFromMinigame = () => {
  try {
    // Get current energy drinks using secure storage
    const energyDrinksCount = secureStorage.getEnergyDrinks();

    // Add 1 energy drink, max 5
    const newCount = Math.min(energyDrinksCount + 1, 5);
    secureStorage.setEnergyDrinks(newCount);

    // Check if energy drinks are now full
    if (newCount >= 5) {
      return { success: true, energyFull: true, count: newCount };
    }

    return { success: true, energyFull: false, count: newCount };
  } catch (error) {
    return { success: false, error };
  }
};

export const showEnergyFullNotification = () => {
  // Create a simple notification that energy is full
  if (typeof window !== "undefined") {
    // You can customize this notification style
    const notification = document.createElement("div");
    notification.innerHTML = `
      <div style="
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #8b5cf6, #a855f7);
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 9999;
        font-family: 'Komikazoom', sans-serif;
        font-size: 18px;
        text-align: center;
        backdrop-filter: blur(10px);
      ">
        <div style="font-size: 24px; margin-bottom: 10px;">🎉 Energy Drinks Penuh! 🎉</div>
        <div style="font-size: 16px; opacity: 0.9;">Kembali ke permainan utama untuk melanjutkan!</div>
        <div style="margin-top: 15px;">
          <button onclick="window.location.href='/2025/porsenigama/permainan/main'" 
                  style="
                    background: #22c55e;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 8px;
                    font-size: 14px;
                    cursor: pointer;
                    font-weight: bold;
                  ">
            🎮 Main Game Utama
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }
};

// Function for minigames to call when player succeeds
export const handleMinigameSuccess = () => {
  const result = addEnergyDrinkFromMinigame();

  if (result.success && result.energyFull) {
    // Energy is full, show notification to return to main game
    showEnergyFullNotification();
  }

  return result;
};
