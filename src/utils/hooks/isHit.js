export function isHit(ball) {
  switch (true) {
    // gamelan 1
    case ball.y < -620 && ball.x < -112 && ball.x > -180:
      return "gamelan1";

    // gamelan 2
    case ball.y < -622 && ball.x > -50 && ball.x < 50:
      return "gamelan2";

    // gamelan 3
    case ball.y < -620 && ball.x > 112 && ball.x < 180:
      return "gamelan3";

    default:
      return null;
  }
}
