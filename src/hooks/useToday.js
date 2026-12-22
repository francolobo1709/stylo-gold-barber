import { useEffect, useState } from 'react';
import { startOfLocalDay, toLocalDateKey } from '../utils/date';

/**
 * Devuelve el inicio del día local y se actualiza automáticamente al cambiar el día.
 */
export function useToday() {
  const [today, setToday] = useState(() => startOfLocalDay(new Date()));

  useEffect(() => {
    const refreshToday = () => {
      const current = startOfLocalDay(new Date());
      setToday((previous) =>
        toLocalDateKey(previous) === toLocalDateKey(current) ? previous : current,
      );
    };

    const intervalId = window.setInterval(refreshToday, 30000);
    window.addEventListener('focus', refreshToday);
    document.addEventListener('visibilitychange', refreshToday);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshToday);
      document.removeEventListener('visibilitychange', refreshToday);
    };
  }, []);

  return today;
}

/**
 * Hora actual actualizada periódicamente para ocultar horarios pasados del día.
 */
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(intervalId);
  }, [intervalMs]);

  return now;
}
