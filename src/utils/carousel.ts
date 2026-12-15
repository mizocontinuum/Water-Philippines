export function getCircularDiff(index: number, active: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - active;
  if (total > 2) {
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
  }
  return diff;
}
