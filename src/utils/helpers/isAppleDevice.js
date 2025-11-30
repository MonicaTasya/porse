// Apple Device detection
export const isAppleDevice = () => {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }

  const userAgent = navigator.userAgent;
  return (
    /iPad|iPhone|iPod/.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || // iPad Pro
    /Macintosh|Mac OS X/.test(userAgent)
  );
};
