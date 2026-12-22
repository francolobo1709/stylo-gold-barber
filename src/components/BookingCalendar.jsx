import { useEffect, useMemo, useState, useId } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CALENDAR_MAX_DATE_KEY } from '../config/schedule';
import {
  compareLocalDateKeys,
  formatFullDateEsAR,
  getMonthGrid,
  getMonthLabels,
  getWeekdayLabels,
  parseLocalDateKey,
  toLocalDateKey,
} from '../utils/date';
import { isWorkingDate } from '../utils/schedule';

function clampMonth(year, month, minYear, minMonth, maxYear, maxMonth) {
  const normalized = new Date(year, month, 1);
  const normalizedYear = normalized.getFullYear();
  const normalizedMonth = normalized.getMonth();

  if (
    normalizedYear < minYear ||
    (normalizedYear === minYear && normalizedMonth < minMonth)
  ) {
    return { year: minYear, month: minMonth };
  }
  if (
    normalizedYear > maxYear ||
    (normalizedYear === maxYear && normalizedMonth > maxMonth)
  ) {
    return { year: maxYear, month: maxMonth };
  }
  return { year: normalizedYear, month: normalizedMonth };
}

export function BookingCalendar({
  selectedDateKey,
  onSelectDate,
  schedule,
  today,
}) {
  const monthSelectId = useId();
  const yearSelectId = useId();

  const todayKey = toLocalDateKey(today);
  const minYear = today.getFullYear();
  const minMonth = today.getMonth();

  const configuredMaxDate = parseLocalDateKey(CALENDAR_MAX_DATE_KEY);
  const maxDate =
    configuredMaxDate &&
    compareLocalDateKeys(CALENDAR_MAX_DATE_KEY, todayKey) >= 0
      ? configuredMaxDate
      : new Date(today.getFullYear(), 11, 31);
  const maxKey = toLocalDateKey(maxDate);
  const maxYear = maxDate.getFullYear();
  const maxMonth = maxDate.getMonth();

  const initialDate = parseLocalDateKey(selectedDateKey) ?? today;
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    const parsed = parseLocalDateKey(selectedDateKey);
    if (!parsed) return;
    setViewYear(parsed.getFullYear());
    setViewMonth(parsed.getMonth());
  }, [selectedDateKey]);

  useEffect(() => {
    const clamped = clampMonth(
      viewYear,
      viewMonth,
      minYear,
      minMonth,
      maxYear,
      maxMonth,
    );
    if (clamped.year !== viewYear || clamped.month !== viewMonth) {
      setViewYear(clamped.year);
      setViewMonth(clamped.month);
    }
  }, [
    viewYear,
    viewMonth,
    minYear,
    minMonth,
    maxYear,
    maxMonth,
  ]);

  const days = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  const monthLabels = getMonthLabels();
  const weekdayLabels = getWeekdayLabels();
  const years = useMemo(() => {
    const list = [];
    for (let year = minYear; year <= maxYear; year += 1) list.push(year);
    return list;
  }, [minYear, maxYear]);

  const canGoPrev = viewYear > minYear || (viewYear === minYear && viewMonth > minMonth);
  const canGoNext = viewYear < maxYear || (viewYear === maxYear && viewMonth < maxMonth);

  const goToMonth = (year, month) => {
    const clamped = clampMonth(
      year,
      month,
      minYear,
      minMonth,
      maxYear,
      maxMonth,
    );
    setViewYear(clamped.year);
    setViewMonth(clamped.month);
  };

  const selectedFullLabel = selectedDateKey
    ? formatFullDateEsAR(parseLocalDateKey(selectedDateKey))
    : null;
  const selectedDisplayLabel = selectedFullLabel
    ? selectedFullLabel.charAt(0).toUpperCase() + selectedFullLabel.slice(1)
    : null;

  return (
    <div className="rounded-2xl bg-barber-surface border border-barber-border p-4">
      <div className="flex items-center justify-between gap-2 mb-4">
        <button
          type="button"
          onClick={() => goToMonth(viewYear, viewMonth - 1)}
          disabled={!canGoPrev}
          aria-label="Mes anterior"
          className="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-barber-border bg-barber-bg text-gold transition hover:border-gold disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <label htmlFor={monthSelectId} className="sr-only">
            Mes
          </label>
          <select
            id={monthSelectId}
            value={viewMonth}
            onChange={(event) =>
              goToMonth(viewYear, Number(event.target.value))
            }
            className="min-h-[44px] max-w-[130px] rounded-xl bg-barber-bg border border-barber-border px-2.5 text-sm font-semibold text-gold-light capitalize focus:outline-none focus:border-gold"
          >
            {monthLabels.map((label, index) => {
              const disabled =
                (viewYear === minYear && index < minMonth) ||
                (viewYear === maxYear && index > maxMonth);
              return (
                <option key={label} value={index} disabled={disabled}>
                  {label}
                </option>
              );
            })}
          </select>

          <label htmlFor={yearSelectId} className="sr-only">
            Año
          </label>
          <select
            id={yearSelectId}
            value={viewYear}
            onChange={(event) =>
              goToMonth(Number(event.target.value), viewMonth)
            }
            className="min-h-[44px] rounded-xl bg-barber-bg border border-barber-border px-2.5 text-sm font-semibold text-gold-light focus:outline-none focus:border-gold"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => goToMonth(viewYear, viewMonth + 1)}
          disabled={!canGoNext}
          aria-label="Mes siguiente"
          className="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-barber-border bg-barber-bg text-gold transition hover:border-gold disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1.5">
        {weekdayLabels.map((label) => (
          <span
            key={label}
            className="text-center text-[10px] font-bold uppercase tracking-wide text-barber-muted"
          >
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} aria-hidden="true" />;
          }

          const dateKey = toLocalDateKey(date);
          const isPast = compareLocalDateKeys(dateKey, todayKey) < 0;
          const isAfterMax = compareLocalDateKeys(dateKey, maxKey) > 0;
          const isWorking = isWorkingDate(date, schedule);
          const disabled = isPast || isAfterMax || !isWorking;
          const isSelected = dateKey === selectedDateKey;
          const isToday = dateKey === todayKey;
          const fullLabel = formatFullDateEsAR(date);

          return (
            <button
              key={dateKey}
              type="button"
              disabled={disabled}
              onClick={() => onSelectDate(dateKey)}
              aria-pressed={isSelected}
              aria-label={disabled ? `${fullLabel} (no disponible)` : fullLabel}
              className={`min-h-[44px] rounded-xl border text-sm font-semibold flex flex-col items-center justify-center leading-none transition ${
                isSelected
                  ? 'bg-gold text-barber-bg border-gold'
                  : disabled
                    ? 'bg-barber-bg/40 text-barber-muted/40 border-transparent cursor-not-allowed'
                    : 'bg-barber-bg text-barber-text border-barber-border hover:border-gold-dark'
              } ${isToday && !isSelected ? 'ring-1 ring-gold/70' : ''}`}
            >
              <span>{date.getDate()}</span>
              {isToday && (
                <span
                  className={`mt-1 text-[8px] font-bold uppercase leading-none ${
                    isSelected ? 'text-barber-bg/80' : 'text-gold-light'
                  }`}
                >
                  Hoy
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-3 space-y-1">
        {selectedDisplayLabel ? (
          <p className="text-xs text-barber-muted">
            Fecha elegida:{' '}
            <span className="font-semibold text-gold-light">
              {selectedDisplayLabel}
            </span>
          </p>
        ) : (
          <p className="text-xs text-barber-muted">
            Elegí una fecha disponible para continuar.
          </p>
        )}
        <p className="text-[11px] text-barber-muted/80">
          Días atenuados: no disponibles. Calendario disponible hasta diciembre de 2028.
        </p>
      </div>
    </div>
  );
}
