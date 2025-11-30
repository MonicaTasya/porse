import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";
import { app } from "./config";

// Get messaging instance
let messaging = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        messaging = getMessaging(app);
      } else {
        console.warn("Firebase messaging not supported in this browser");
      }
    })
    .catch((error) => {
      console.error("Error checking messaging support:", error);
    });
}

// Request FCM token and subscribe to topic
export const requestForToken = async () => {
  try {
    if (!messaging) {
      throw new Error("Messaging not initialized");
    }

    // Request notification permission
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.log("Notification permission denied");
      return null;
    }

    // Register service worker first
    let registration = null;
    if ("serviceWorker" in navigator) {
      try {
        const swPath = process.env.NEXT_PUBLIC_BASE_PATH
          ? `${process.env.NEXT_PUBLIC_BASE_PATH}/firebase-messaging-sw.js`
          : "/firebase-messaging-sw.js";

        console.log("Attempting to register service worker at:", swPath);

        registration = await navigator.serviceWorker.register(swPath, {
          scope: "/",
        });
        console.log("Service Worker registered:", registration);

        await navigator.serviceWorker.ready;
      } catch (error) {
        console.log("Service Worker registration failed:", error);
        registration = await navigator.serviceWorker.getRegistration();
      }
    }

    const tokenOptions = {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    };

    if (registration) {
      tokenOptions.serviceWorkerRegistration = registration;
    }

    const currentToken = await getToken(messaging, tokenOptions);

    if (currentToken) {
      console.log("FCM Token:", currentToken);

      // Subscribe to topic only if not already subscribed
      const TOPIC = "porsenigama2025";
      const currentStatus = getSubscriptionStatus();

      if (!currentStatus) {
        const isSubscribed = await subscribeToTopic(currentToken, TOPIC);
        return {
          token: currentToken,
          isSubscribed: isSubscribed,
        };
      } else {
        return {
          token: currentToken,
          isSubscribed: true,
        };
      }
    } else {
      console.log("No registration token available.");
      return null;
    }
  } catch (error) {
    console.error("An error occurred while retrieving token:", error);
    return null;
  }
};

// Subscribe to a topic
export const subscribeToTopic = async (token, topic) => {
  try {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const response = await fetch(`${basePath}/api/firebase/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token, topic }),
    });

    const data = await response.json();

    if (data.success) {
      console.log(`Successfully subscribed to topic: ${topic}`);
      setSubscriptionStatus(true);
      return true;
    } else {
      console.error(`Failed to subscribe to topic: ${topic}`);
      return false;
    }
  } catch (error) {
    console.error("Error subscribing to topic:", error);
    return false;
  }
};

// Unsubscribe from a topic
export const unsubscribeFromTopic = async (token, topic) => {
  try {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const response = await fetch(`${basePath}/api/firebase/unsubscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token, topic }),
    });

    const data = await response.json();

    if (data.success) {
      console.log(`Successfully unsubscribed from topic: ${topic}`);
      setSubscriptionStatus(false);
      return true;
    } else {
      console.error(`Failed to unsubscribe from topic: ${topic}`);
      return false;
    }
  } catch (error) {
    console.error("Error unsubscribing from topic:", error);
    return false;
  }
};

// Get subscription status from localStorage
export const getSubscriptionStatus = () => {
  try {
    return localStorage.getItem("notificationSubscribed") === "true";
  } catch (error) {
    console.error("Error getting subscription status:", error);
    return false;
  }
};

// Set subscription status in localStorage
export const setSubscriptionStatus = (isSubscribed) => {
  try {
    localStorage.setItem("notificationSubscribed", isSubscribed.toString());
    try {
      if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
        const event = new CustomEvent("notification-subscription-changed", {
          detail: { isSubscribed: !!isSubscribed },
        });
        window.dispatchEvent(event);
      }
    } catch (err) {
      console.error("Error dispatching subscription change event:", err);
    }
  } catch (error) {
    console.error("Error setting subscription status:", error);
  }
};

// Check notification permission status without requesting
export const checkNotificationPermission = () => {
  try {
    return Notification.permission;
  } catch (error) {
    console.error("Error checking notification permission:", error);
    return "default";
  }
};

// Get existing token without requesting permission
export const getExistingToken = async () => {
  try {
    if (!messaging) {
      throw new Error("Messaging not initialized");
    }

    // Only get token if permission is already granted
    if (Notification.permission !== "granted") {
      return null;
    }

    // Register service worker first
    let registration = null;
    if ("serviceWorker" in navigator) {
      try {
        const swPath = process.env.NEXT_PUBLIC_BASE_PATH
          ? `${process.env.NEXT_PUBLIC_BASE_PATH}/firebase-messaging-sw.js`
          : "/firebase-messaging-sw.js";

        registration = await navigator.serviceWorker.register(swPath, {
          scope: "/",
        });
        await navigator.serviceWorker.ready;
      } catch (error) {
        console.log("Service Worker registration failed:", error);
        registration = await navigator.serviceWorker.getRegistration();
      }
    }

    const tokenOptions = {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    };

    if (registration) {
      tokenOptions.serviceWorkerRegistration = registration;
    }

    const currentToken = await getToken(messaging, tokenOptions);
    return currentToken;
  } catch (error) {
    console.error("Error getting existing token:", error);
    return null;
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) {
      console.error("Messaging not initialized");
      return;
    }

    onMessage(messaging, (payload) => {
      console.log("Message received:", payload);
      resolve(payload);
    });
  });
