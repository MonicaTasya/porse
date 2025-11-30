"use client";

import { useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { useNotification } from "@/utils/hooks/useNotification";
import { isAppleDevice } from "@/utils/helpers/isAppleDevice";
import {
  NotificationActivationModal,
  NotificationDeactivationModal,
} from "@/components/Element/NotificationModal";
import { cn } from "@/utils/helpers/cn";
import PropTypes from "prop-types";

export function NotificationButton({ className = "" }) {
  const { loading, initialChecking, isSubscribed, subscribe, unsubscribe } = useNotification();
  const [showActivationModal, setShowActivationModal] = useState(false);
  const [showDeactivationModal, setShowDeactivationModal] = useState(false);

  const handleNotificationClick = () => {
    if (isSubscribed) {
      setShowDeactivationModal(true);
    } else {
      setShowActivationModal(true);
    }
  };

  const handleActivate = async () => {
    setShowActivationModal(false);
    await subscribe();
  };

  const handleDeactivate = async () => {
    setShowDeactivationModal(false);
    await unsubscribe();
  };

  return (
    <>
      <button
        onClick={handleNotificationClick}
        disabled={initialChecking || loading}
        className={cn(
          "relative flex cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <div className="flex items-center justify-center">
          {isSubscribed ? (
            <BellOff className="block h-auto w-[0.9rem] flex-none self-center sm:w-[1.1rem] lg:w-[1.1rem] lg:pt-0.5 2xl:w-[1.3rem]" />
          ) : (
            <Bell className="block h-auto w-[0.9rem] flex-none self-center sm:w-[1.1rem] lg:w-[1.1rem] lg:pt-0.5 2xl:w-[1.3rem]" />
          )}
          <span className="ml-2 lg:hidden">
            {initialChecking
              ? "Memeriksa..."
              : isSubscribed
                ? "Nonaktifkan Notifikasi"
                : "Aktifkan Notifikasi"}
          </span>
        </div>
        {/* Notification indicator dot for unsubscribed state */}
        {!isSubscribed && !initialChecking && (
          <span className="absolute -top-1 -right-1 hidden h-4 w-4 rounded-full bg-red-500 transition-colors ease-in-out group-hover:bg-red-600 lg:block" />
        )}
      </button>

      {/* Modals */}
      <NotificationActivationModal
        isOpen={showActivationModal}
        onClose={() => setShowActivationModal(false)}
        onActivate={handleActivate}
        loading={loading}
      />
      <NotificationDeactivationModal
        isOpen={showDeactivationModal}
        onClose={() => setShowDeactivationModal(false)}
        onDeactivate={handleDeactivate}
        loading={loading}
      />
    </>
  );
}

NotificationButton.propTypes = {
  className: PropTypes.string,
};
