export const getBrowserInfo = () => {
  // Check if we're on the client side
  if (typeof window === "undefined") {
    return {
      isChrome: false,
      isEdge: false,
      userAgent: "",
    };
  }

  const userAgent = window.navigator.userAgent.toLowerCase();

  // Detect Chrome (but not Edge)
  // Note: Edge also includes "Chrome" in UA, so we need to exclude it
  const isChrome =
    userAgent.includes("chrome") &&
    userAgent.includes("webkit") &&
    !userAgent.includes("edge") &&
    !userAgent.includes("edg/");

  // Detect Edge (both EdgeHTML and Chromium-based)
  const isEdge = userAgent.includes("edge") || userAgent.includes("edg/");

  return {
    isChrome,
    isEdge,
    userAgent,
  };
};

// React hook for browser detection
export const useBrowserDetection = () => {
  if (typeof window === "undefined") {
    return {
      isChrome: false,
      isEdge: false,
      userAgent: "",
    };
  }

  return getBrowserInfo();
};

// Usage example with SSR safety
export const isChromeOrEdge = () => {
  const { isChrome, isEdge } = getBrowserInfo();
  return isChrome || isEdge;
};
