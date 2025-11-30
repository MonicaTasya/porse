"use client";

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";

// Helper function to get image paths
const getBackgroundImages = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return [
    `${basePath}/assets/permainan/bg-stadion.webp`,
    `${basePath}/assets/permainan/bg-gor.webp`,
    `${basePath}/assets/permainan/bg-wisdom.webp`,
  ];
};

// Helper function to get ground Y position (same as gameStats.js)
const getGroundY = () => {
  if (typeof window === "undefined") {
    return 600; // SSR fallback
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  // Mobile portrait (base) - iPhone SE, small phones (< 640px)
  if (width < 640) {
    return height >= 800 ? 530 : 480;
  }
  // SM breakpoint - larger phones (640-768px)
  else if (width < 768) {
    return height >= 900 ? 600 : 550;
  }
  // MD breakpoint - tablets portrait (768-1024px)
  else if (width < 1024) {
    return height >= 1024 ? 680 : 620;
  }
  // LG breakpoint - tablets landscape, small laptops (1024-1280px)
  else if (width < 1280) {
    return height >= 900 ? 600 : 550;
  }
  // XL+ breakpoint - desktop, large screens (>= 1280px)
  else {
    return height >= 1080 ? 720 : height >= 900 ? 600 : 550;
  }
};

function Background({ speed }) {
  const BACKGROUND_IMAGES = getBackgroundImages();

  // State yang dibutuhkan HANYA satu: indeks gambar yang sedang ditampilkan
  const [index, setIndex] = useState(0);

  // State untuk ground Y position
  const [groundY, setGroundY] = useState(600);

  // Update ground Y on mount and resize
  useEffect(() => {
    const updateGroundY = () => {
      setGroundY(getGroundY());
    };

    updateGroundY();
    window.addEventListener("resize", updateGroundY);
    return () => window.removeEventListener("resize", updateGroundY);
  }, []);

  // Efek untuk mengganti indeks gambar secara berkala
  useEffect(() => {
    const interval = setInterval(() => {
      // Mengganti ke indeks berikutnya, kembali ke awal jika sudah di akhir
      setIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_IMAGES.length);
    }, 8000); // Ganti gambar setiap 8 detik

    // Membersihkan interval saat komponen di-unmount
    return () => clearInterval(interval);
  }, [BACKGROUND_IMAGES.length]); // Dependency array hanya butuh panjang array

  // Efek untuk scrolling (tidak diubah, tetap sama)
  const [position, setPosition] = useState(0);
  useEffect(() => {
    let animationId;
    const updatePosition = () => {
      setPosition((prev) => prev - speed);
      animationId = requestAnimationFrame(updatePosition);
    };
    animationId = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(animationId);
  }, [speed]);

  return (
    <div className="absolute inset-0 aspect-[9/16] h-full overflow-hidden bg-black">
      {/* AnimatePresence menangani animasi saat komponen masuk/keluar dari DOM */}
      <AnimatePresence>
        <motion.div
          // 'key' sangat penting! Saat key berubah, AnimatePresence tahu ada elemen baru
          key={index}
          className="absolute inset-0 aspect-[9/16] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${BACKGROUND_IMAGES[index]}')`,
          }}
          // Definisi animasi
          initial={{ opacity: 0 }} // Kondisi awal (saat masuk)
          animate={{ opacity: 1 }} // Kondisi saat animasi selesai
          exit={{ opacity: 0 }} // Kondisi saat akan keluar
          transition={{ duration: 1.5, ease: "easeInOut" }} // Durasi dan tipe transisi
        />
      </AnimatePresence>

      {/* Ground indicator box - Visual guide untuk pijakan */}
      {/* Offset +20px untuk align dengan kaki player (player height 70px, positioned at y-50) */}
      <div
        className="pointer-events-none absolute left-0 z-10 w-full bg-black opacity-40"
        style={{
          top: `${groundY + 20}px`,
          bottom: 0,
        }}
      />
    </div>
  );
}

Background.propTypes = {
  speed: PropTypes.number.isRequired,
  onBackgroundChange: PropTypes.func,
};

const MemoizedBackground = React.memo(Background);
export default MemoizedBackground;
