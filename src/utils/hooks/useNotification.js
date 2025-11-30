"use client";

import { useState, useEffect, useCallback } from "react";
import {
  requestForToken,
  getSubscriptionStatus,
  getExistingToken,
  checkNotificationPermission,
  unsubscribeFromTopic,
} from "@/utils/firebase/messaging";
import { isAppleDevice } from "@/utils/helpers/isAppleDevice";
import { isPWA, isIOSPWA } from "@/utils/helpers/isPWA";

const TOPIC = "porsenigama2025";

export function useNotification() {
  const [loading, setLoading] = useState(false);
  const [initialChecking, setInitialChecking] = useState(true);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isPWAMode, setIsPWAMode] = useState(false);
  const [canUseNotifications, setCanUseNotifications] = useState(true);

  // Get and store FCM token
  const getAndStoreToken = async (shouldLogWarning = false) => {
    try {
      const tokenData = await requestForToken();
      if (tokenData && tokenData.token) {
        localStorage.setItem("fcmToken", tokenData.token);
        setToken(tokenData.token);
        setIsSubscribed(tokenData.isSubscribed);
        return tokenData;
      } else {
        if (shouldLogWarning) {
          console.warn("No token found.");
        }
        return null;
      }
    } catch (error) {
      console.error("Error getting token:", error);
      setError(error.message);
      return null;
    }
  };

  // Check subscription status
  const checkSubscriptionStatus = useCallback(async () => {
    try {
      setInitialChecking(true);
      let storedToken = localStorage.getItem("fcmToken");

      if (storedToken) {
        // Get subscription status from localStorage
        const subscribed = getSubscriptionStatus();
        setToken(storedToken);
        setIsSubscribed(subscribed);
      } else {
        // Check if permission is already granted and get existing token
        const permission = checkNotificationPermission();
        if (permission === "granted") {
          const existingToken = await getExistingToken();
          if (existingToken) {
            localStorage.setItem("fcmToken", existingToken);
            setToken(existingToken);
            const subscribed = getSubscriptionStatus();
            setIsSubscribed(subscribed);
          }
        }
      }
    } catch (err) {
      console.error("Error checking subscription status:", err);
      setError(err.message);
    } finally {
      setInitialChecking(false);
    }
  }, []);

  // Sync subscription status across components in the same tab (custom event)
  useEffect(() => {
    const handleSubscriptionChanged = (e) => {
      try {
        const subscribed = Boolean(e?.detail?.isSubscribed);
        setIsSubscribed(subscribed);
      } catch (err) {
        console.error("Error handling subscription change event:", err);
      }
    };

    const handleStorage = (e) => {
      if (e.key === "notificationSubscribed") {
        setIsSubscribed(e.newValue === "true");
      }
      if (e.key === "fcmToken") {
        setToken(e.newValue);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("notification-subscription-changed", handleSubscriptionChanged);
      window.addEventListener("storage", handleStorage);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("notification-subscription-changed", handleSubscriptionChanged);
        window.removeEventListener("storage", handleStorage);
      }
    };
  }, []);

  // Subscribe to notifications
  const subscribe = async () => {
    setLoading(true);
    setError(null);

    try {
      const tokenData = await getAndStoreToken(true);
      if (!tokenData) {
        throw new Error("Tidak dapat mendapatkan token notifikasi");
      }

      setIsSubscribed(true);
      return { success: true, message: "Berhasil berlangganan notifikasi!" };
    } catch (error) {
      console.error("Error subscribing:", error);
      setError(error.message);
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Unsubscribe from notifications
  const unsubscribe = async () => {
    setLoading(true);
    setError(null);

    try {
      const storedToken = localStorage.getItem("fcmToken");
      if (!storedToken) {
        throw new Error("Token tidak ditemukan");
      }

      const result = await unsubscribeFromTopic(storedToken, TOPIC);
      if (result) {
        setIsSubscribed(false);
        return { success: true, message: "Berhasil berhenti berlangganan notifikasi!" };
      } else {
        throw new Error("Gagal berhenti berlangganan");
      }
    } catch (error) {
      console.error("Error unsubscribing:", error);
      setError(error.message);
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Detect device and PWA status
      const iosDevice = isAppleDevice();
      const pwaMode = isPWA() || isIOSPWA();

      setIsIOS(iosDevice);
      setIsPWAMode(pwaMode);

      // On iOS, only allow notifications if opened from Home Screen (PWA mode)
      setCanUseNotifications(!iosDevice || pwaMode);

      checkSubscriptionStatus();
    }
  }, [checkSubscriptionStatus]);

  return {
    loading,
    initialChecking,
    isSubscribed,
    token,
    error,
    subscribe,
    unsubscribe,
    checkSubscriptionStatus,
    isIOS,
    isPWAMode,
    canUseNotifications,
  };
}
