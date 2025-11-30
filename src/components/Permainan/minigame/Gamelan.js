//Gamelan.js - Debugged version
"use client";
import PropTypes from "prop-types";
import { isHit } from "@/utils/hooks/isHit";
import { useBall } from "@/components/Permainan/minigame/Ball";
import { useEffect } from "react";

function Gamelan({ id, GamColor }) {
  const { ball } = useBall();

  const hitResult = isHit(ball);
  const hit = hitResult === `gamelan${id}`;

  //cek log
  // useEffect(() => {
  //   if (ball.isShot) {
  //     console.log(`Gamelan ${id}:`, {
  //       ballPosition: { x: ball.x, y: ball.y },
  //       hitResult,
  //       hit,
  //       expectedHit: `gamelan${id}`,
  //     });
  //   }
  // }, [ball.x, ball.y, ball.isShot, id, hitResult, hit]);

  if (hit) {
    console.log(`gamelan${id} kena!`);
  }

  return (
    <div
      className={`flex h-5 w-20 flex-row items-center justify-center rounded-full border-2 border-white text-black ${
        hit ? `${GamColor}` : "bg-yellow-300"
      }`}
    >
      {id}
    </div>
  );
}

Gamelan.propTypes = {
  id: PropTypes.number.isRequired,
  GamColor: PropTypes.string.isRequired,
};

export default Gamelan;
