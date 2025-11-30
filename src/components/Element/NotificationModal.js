"use client";

import { Modal } from "@/components/Element/Modal";
import { Button } from "@/components/Layout/Button";
import { BellRing, BellOff } from "lucide-react";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { isAppleDevice } from "@/utils/helpers/isAppleDevice";
import { isPWA, isIOSPWA } from "@/utils/helpers/isPWA";

const ACTIVATION_GUIDE = {
  title: "Aktivasi Notifikasi Porsenigama",
  general: {
    title: "Dapatkan Update Terbaru!",
    subtitle: "Dengan mengaktifkan notifikasi, Anda akan mendapatkan:",
    benefits: ["Pengumuman update hasil dan klasemen", "Pengumuman penting seputar acara"],
  },
  ios: {
    title: "⚠️ Panduan Pengguna IOS",
    subtitle:
      "Notifikasi hanya dapat diaktifkan jika aplikasi dibuka dari Home Screen. Ikuti langkah berikut:",
    steps: [
      "Buka website Porsenigama di Safari.",
      'Ketuk ikon "Share" (kotak dengan panah) lalu pilih "Add to Home Screen".',
      'Ketuk "Add" di pojok kanan atas.',
      'Tutup Safari, lalu buka aplikasi dari "Home Screen." dan tekan "Aktifkan Notifikasi"',
    ],
    note: "Setelah menambahkan ke Home Screen, tutup Safari lalu buka aplikasi dari ikon untuk memastikan notifikasi dapat diaktifkan.",
  },
};

export function NotificationActivationModal({ isOpen, onClose, onActivate, loading }) {
  const [isIOS, setIsIOS] = useState(false);
  const [isPWAMode, setIsPWAMode] = useState(false);
  const [canUseNotifications, setCanUseNotifications] = useState(true);

  useEffect(() => {
    const iosDevice = isAppleDevice();
    const pwaMode = isPWA() || isIOSPWA();

    setIsIOS(iosDevice);
    setIsPWAMode(pwaMode);
    setCanUseNotifications(!iosDevice || pwaMode);
  }, []);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="max-w-2xl">
        <h2 className="text-neutral-1000 mb-4 text-xl font-bold">{ACTIVATION_GUIDE.title}</h2>

        {/* Benefits Section */}
        {(!isIOS || isPWAMode) && (
          <div className="mb-6">
            <h3 className="mb-2 text-lg font-semibold text-purple-700">
              {ACTIVATION_GUIDE.general.title}
            </h3>
            <p className="mb-3 text-sm text-gray-600">{ACTIVATION_GUIDE.general.subtitle}</p>
            <ul className="ml-5 list-disc space-y-1">
              {ACTIVATION_GUIDE.general.benefits.map((benefit, index) => (
                <li key={index} className="text-neutral-1000 text-sm">
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* iOS Special Instructions */}
        {isIOS && !isPWAMode && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <h3 className="mb-2 text-lg font-semibold text-red-800">
              {ACTIVATION_GUIDE.ios.title}
            </h3>
            <p className="mb-3 text-sm text-red-700">{ACTIVATION_GUIDE.ios.subtitle}</p>
            <ol className="ml-5 list-decimal space-y-2">
              {ACTIVATION_GUIDE.ios.steps.map((step, index) => (
                <li key={index} className={`text-sm ${!isPWAMode && "text-red-800"}`}>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
          <Button
            onClick={onClose}
            variant="outline"
            disabled={loading}
            className="text-neutral-1000"
          >
            Batal
          </Button>
          <Button
            onClick={onActivate}
            variant="purple"
            disabled={loading || !canUseNotifications}
            className="flex cursor-pointer items-center gap-2 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:!bg-purple-700"
          >
            <BellRing className="h-[18px] w-[18px]" />
            {loading ? "Mengaktifkan..." : "Aktifkan Notifikasi"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

NotificationActivationModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onActivate: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

export function NotificationDeactivationModal({ isOpen, onClose, onDeactivate, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="max-w-md">
        <h2 className="text-neutral-1000 mb-4 text-xl font-bold">
          Konfirmasi Nonaktifkan Notifikasi
        </h2>

        <p className="mb-6 text-sm text-gray-600">
          Apakah Anda yakin ingin menonaktifkan notifikasi Porsenigama? Anda mungkin akan melewatkan
          informasi penting tentang acara.
        </p>

        <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
          <Button
            onClick={onClose}
            variant="outline"
            disabled={loading}
            className="text-neutral-1000"
          >
            Batal
          </Button>
          <Button
            onClick={onDeactivate}
            variant="purple"
            disabled={loading}
            className="flex items-center gap-2"
          >
            <BellOff className="h-[18px] w-[18px]" />
            {loading ? "Menonaktifkan..." : "Nonaktifkan"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

NotificationDeactivationModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onDeactivate: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
