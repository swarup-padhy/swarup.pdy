import { useEffect, useState } from 'react';
import { formatTimeInZone } from '../utils/formatTime';

export function useLiveClock(timeZone: string, zoneLabel: string): string {
  const [label, setLabel] = useState(() =>
    formatTimeInZone(new Date(), timeZone, zoneLabel),
  );

  useEffect(() => {
    const update = () => {
      setLabel(formatTimeInZone(new Date(), timeZone, zoneLabel));
    };

    update();

    let intervalId: number | undefined;
    const now = new Date();
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;

    const timeoutId = window.setTimeout(() => {
      update();
      intervalId = window.setInterval(update, 60_000);
    }, msUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [timeZone, zoneLabel]);

  return label;
}
