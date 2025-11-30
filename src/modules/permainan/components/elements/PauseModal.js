"use client";

import { useState } from "react";
import PropTypes from "prop-types";
import { X } from "lucide-react";
import GalleryModal from "./GalleryModal";
import { Button } from "@/components/Layout/Button";

export default function PauseModal({ onResume, onBackToMenu }) {
  const [showGallery, setShowGallery] = useState(false);

  const handleGalleryClick = () => {
    setShowGallery(true);
  };
  return (
    <div className="absolute inset-0 z-50 flex aspect-[9/16] h-full items-center justify-center bg-black/70">
      <div className="relative mx-4 w-full max-w-sm rounded-lg bg-white p-6 text-black">
        <h2 className="text-neutral-1000 mb-6 text-center text-2xl font-bold">Permainan Dijeda</h2>

        <div className="flex flex-col justify-center space-y-4">
          <Button variant="purple" onClick={onResume}>
            Lanjutkan Permainan
          </Button>

          <Button variant="purple" onClick={handleGalleryClick}>
            Lihat Koleksi
          </Button>
        </div>
        {showGallery && <GalleryModal isOpen={showGallery} onClose={() => setShowGallery(false)} />}
      </div>
    </div>
  );
}

PauseModal.propTypes = {
  onResume: PropTypes.func.isRequired,
  onBackToMenu: PropTypes.func.isRequired,
};
