export function isHit(ballRef, gamelanRefs) {
  if (!ballRef.current) return null;

  const ballRect = ballRef.current.getBoundingClientRect();

  for (const [id, el] of Object.entries(gamelanRefs.current)) {
    if (!el) continue;
    const gamelanRect = el.getBoundingClientRect();

    const overlap =
      ballRect.left < gamelanRect.right &&
      ballRect.right > gamelanRect.left &&
      ballRect.top < gamelanRect.bottom &&
      ballRect.bottom > gamelanRect.top;

    if (overlap) {
      return `gamelan${id}`;
    }
  }

  return null;
}
