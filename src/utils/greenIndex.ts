export function getGreenColor(score: number) {
  if (score >= 0.7) return "#2e7d32"; // green
  if (score >= 0.4) return "#f9a825"; // yellow
  return "#c62828"; // red
}
