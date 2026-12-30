export const key = "nyanternet-v1";
export function create(now) {
  return { name: "치즈", stats: [72, 85, 64], born: now, time: now, xp: 0 };
}
export function restore(raw, now) {
  try {
    const g = JSON.parse(raw);
    if (
      typeof g.name === "string" &&
      g.name.trim() &&
      g.name.length <= 12 &&
      Array.isArray(g.stats) &&
      g.stats.length === 3 &&
      g.stats.every((n) => Number.isFinite(n) && n >= 0 && n <= 100) &&
      Number.isSafeInteger(g.xp) &&
      g.xp >= 0 &&
      Number.isFinite(g.born) &&
      Number.isFinite(g.time)
    )
      return tick(g, now);
  } catch {}
  return create(now);
}
export function tick(g, now) {
  const minutes = Math.floor((now - g.time) / 60000);
  if (minutes <= 0) return g;
  return {
    ...g,
    time: g.time + minutes * 60000,
    stats: g.stats.map((n, i) => Math.max(0, n - minutes / [6, 9, 8][i])),
  };
}
export function act(g, i) {
  if (i === 1 && (g.stats[0] < 10 || g.stats[2] < 15)) return g;
  const delta = [
    [35, 3, 0],
    [-10, 35, -15],
    [-4, 0, 45],
    [0, 8, 0],
  ][i];
  if (g.stats[i === 3 ? 1 : i] >= 100) return g;
  return {
    ...g,
    xp: g.xp + (i === 3 ? 2 : 10),
    stats: g.stats.map((n, j) => Math.min(100, Math.max(0, n + delta[j]))),
  };
}
