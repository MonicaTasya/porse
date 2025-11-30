"use client";
import PropTypes from "prop-types";
import { useBall } from "@/modules/permainan/components/games/Ball";
import { forwardRef, useState, useEffect } from "react";
import Image from "next/image";

const Gamelan = forwardRef(function Gamelan({ id, GamColor, src }, ref) {
  const { targetPattern, currentTargetIndex, hitConfirmationId, gameStarted } = useBall();
  const [showPattern, setShowPattern] = useState(false);

  // Show pattern sequence with blinks at the beginning of each round
  useEffect(() => {
    const timers = [];

    if (targetPattern && currentTargetIndex === 0 && gameStarted) {
      // Find positions of this gamelan in the pattern
      const positions = targetPattern
        .map((patternId, index) => (patternId === id ? index : -1))
        .filter((pos) => pos !== -1);

      if (positions.length > 0) {
        // Show blinks for each position this gamelan appears in the pattern
        positions.forEach((position, blinkIndex) => {
          const delay = 1000 + position * 1000; // 1s initial delay + 1s per position

          const showTimer = setTimeout(() => {
            setShowPattern(true);

            const hideTimer = setTimeout(() => {
              setShowPattern(false);
            }, 500); // Show for 500ms

            timers.push(hideTimer);
          }, delay);

          timers.push(showTimer);
        });
      }
    } else {
      setShowPattern(false);
    }

    // Cleanup all timers
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [targetPattern, currentTargetIndex, id, gameStarted]);
  return (
    <>
      <div ref={ref} className="relative">
        <Image
          src={`${hitConfirmationId === id || showPattern ? src : "/2025/porsenigama/assets/permainan/minigames/gongkuning.webp"}`}
          alt={`Gamelan ${id}`}
          height={80}
          width={80}
          className="object-contain"
        />
      </div>
    </>
  );
});

Gamelan.displayName = "Gamelan";

Gamelan.propTypes = {
  id: PropTypes.number.isRequired,
  GamColor: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
};

export default Gamelan;
