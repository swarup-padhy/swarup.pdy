export function formatTimeInZone(
  date: Date,
  timeZone: string,
  zoneLabel: string,
): string {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return `${zoneLabel} · ${formatted}`;
}
