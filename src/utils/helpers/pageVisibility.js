"use client";

import { useState, useEffect } from "react";

export function usePageVisibility() {
  const [isVisible, setIsVisible] = useState(true);
  const [hiddenTime, setHiddenTime] = useState(0);

  useEffect(() => {
    let timeoutId;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsVisible(false);
        setHiddenTime(Date.now());

        timeoutId = setTimeout(() => {
          window.location.reload();
        }, 300000);
      } else {
        setIsVisible(true);
        clearTimeout(timeoutId);

        if (hiddenTime && Date.now() - hiddenTime > 60000) {
          window.location.reload();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimeout(timeoutId);
    };
  }, [hiddenTime]);

  return isVisible;
}
