"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Layout/Button";

export default function DesktopWarningModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenModal = localStorage.getItem("hasSeenDesktopWarning");

    if (!hasSeenModal) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("hasSeenDesktopWarning", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="shadow-offset-purple relative mx-4 w-full max-w-md bg-white p-6">
        <div className="space-y-4">
          <h2 className="text-neutral-1000 text-left text-xl font-bold">
            Apakah kamu yakin untuk melanjutkan?
          </h2>

          <p className="text-neutral-1000 text-left">
            Pengalaman terbaik didapatkan pada{" "}
            <span className="font-bold italic">desktop / pc</span>. Pastikan internet stabil dan
            memadai sebelum membukanya.
          </p>

          <div className="flex justify-end pt-2">
            <Button variant="purple" onClick={handleClose} className="gap-2">
              Lanjutkan
              <span className="text-lg">→</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
