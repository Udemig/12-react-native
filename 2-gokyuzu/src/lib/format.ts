// 12.6 -> 13°
export function formatTemp(value: number) {
  return `${Math.round(value)}°`;
}

// "2026-12-05T14:00" → "14:00"
export function formatHour(time: string) {
  return time.slice(11, 16);
}

// Günlük listede: ilk gün "Bugün", diğerleri "Pzt", "Sal"...
export function formatDayName(date: string, index: number) {
  if (index === 0) return "Bugün";
  return new Date(date).toLocaleDateString("tr", { weekday: "short" });
}
