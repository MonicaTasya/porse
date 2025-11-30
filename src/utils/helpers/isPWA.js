// PWA Detection utilities
export const isPWA = () => {
  if (typeof window === "undefined") {
    return false;
  }

  // Check if running in standalone mode (opened from Home Screen)
  return (
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true
  );
};

export const isIOSPWA = () => {
  if (typeof window === "undefined") {
    return false;
  }

  // iOS specific PWA detection
  return window.navigator.standalone === true;
};

export const canInstallPWA = () => {
  if (typeof window === "undefined") {
    return false;
  }

  // Check if beforeinstallprompt event is available (Android/Chrome)
  return "serviceWorker" in navigator && "PushManager" in window;
};
