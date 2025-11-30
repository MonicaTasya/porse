"use client";

import { useEffect } from "react";
import CabangLomba from "@/modules/cabang-lomba/CabangLomba";

export default function CabangLombaPage() {
  useEffect(() => {
    try {
      const y = sessionStorage.getItem("cabang-lomba-scroll");
      if (y) {
        const n = Number(y) || 0;
        if (n > 0) {
          window.scrollTo({ top: n, left: 0, behavior: "auto" });
          sessionStorage.removeItem("cabang-lomba-scroll");
        }
      }
    } catch (e) {}
  }, []);

  return <CabangLomba />;
}
