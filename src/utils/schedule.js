import { DEFAULT_WORK_SCHEDULE, SLOT_CONFIG } from '../config/schedule.js';
import {
  addLocalDays,
  compareLocalDateKeys,
  parseLocalDateKey,
  toLocalDateKey,
} from './date.js';

export function parseTimeToMinutes(value) {
  if (!value || typeof value !== 'string') return NaN;
  const [hours, minutes] = value.split(':').map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return NaN;
  return hours * 60 + minutes;
}

export function minutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function getOccupiedMinutes(slotConfig = SLOT_CONFIG) {
  return slotConfig.serviceMinutes + slotConfig.cleaningMinutes;
}

/**
 * Permite horarios particulares por barbero sin romper la configuración global.
 */
export function getEffectiveSchedule(barber) {
  const custom = barber?.schedule ?? {};
  return {
    workingDays: custom.workingDays ?? DEFAULT_WORK_SCHEDULE.workingDays,
    shifts: custom.shifts ?? DEFAULT_WORK_SCHEDULE.shifts,
    breaks: custom.breaks ?? DEFAULT_WORK_SCHEDULE.breaks,
    nonWorkingDays: custom.nonWorkingDays ?? DEFAULT_WORK_SCHEDULE.nonWorkingDays,
  };
}

export function isWorkingDate(date, schedule) {
  const key = toLocalDateKey(date);
  if (schedule.nonWorkingDays.includes(key)) return false;
  return schedule.workingDays.includes(date.getDay());
}

export function findNextWorkingDateKey(startDate, schedule, maxDateKey, maxSearchDays = 366) {
  let current = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
  );

  for (let i = 0; i < maxSearchDays; i += 1) {
    const key = toLocalDateKey(current);
    if (maxDateKey && compareLocalDateKeys(key, maxDateKey) > 0) return null;
    if (isWorkingDate(current, schedule)) return key;
    current = addLocalDays(current, 1);
  }

  return null;
}

function rangesOverlap(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

/**
 * Genera los horarios disponibles de un día para un barbero.
 * Cada turno ocupa servicio + limpieza y se separa según intervalMinutes.
 * No permite exceder el cierre ni superponerse con descansos.
 * Para el día actual, descarta horarios cuya hora de inicio ya pasó.
 */
export function generateDaySlots(
  date,
  schedule,
  { now = new Date(), slotConfig = SLOT_CONFIG } = {},
) {
  if (!date || !schedule) return [];

  const dateKey = toLocalDateKey(date);
  const todayKey = toLocalDateKey(now);
  if (compareLocalDateKeys(dateKey, todayKey) < 0) return [];
  if (!isWorkingDate(date, schedule)) return [];

  const isToday = dateKey === todayKey;
  const nowMinutes =
    isToday ? now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60 : -1;

  const occupiedMinutes = getOccupiedMinutes(slotConfig);
  const stepMinutes = slotConfig.intervalMinutes;

  const breakRanges = (schedule.breaks ?? [])
    .map((item) => ({
      start: parseTimeToMinutes(item.start),
      end: parseTimeToMinutes(item.end),
    }))
    .filter((item) => Number.isFinite(item.start) && Number.isFinite(item.end));

  return (schedule.shifts ?? [])
    .map((shift) => {
      const shiftStart = parseTimeToMinutes(shift.start);
      const shiftEnd = parseTimeToMinutes(shift.end);
      const slots = [];

      if (
        !Number.isFinite(shiftStart) ||
        !Number.isFinite(shiftEnd) ||
        stepMinutes <= 0 ||
        occupiedMinutes <= 0
      ) {
        return { ...shift, slots };
      }

      for (
        let start = shiftStart;
        start + occupiedMinutes <= shiftEnd;
        start += stepMinutes
      ) {
        const endAttention = start + slotConfig.serviceMinutes;
        const endOccupied = start + occupiedMinutes;

        const overlapsBreak = breakRanges.some((rest) =>
          rangesOverlap(start, endOccupied, rest.start, rest.end),
        );
        if (overlapsBreak) continue;
        if (isToday && start <= nowMinutes) continue;

        slots.push({
          time: minutesToTime(start),
          endTime: minutesToTime(endAttention),
          cleaningEndTime: minutesToTime(endOccupied),
          startMinutes: start,
          endMinutes: endAttention,
        });
      }

      return { ...shift, slots };
    })
    .filter((shift) => shift.slots.length > 0);
}

export function getAllSlots(slotsByShift) {
  return slotsByShift.flatMap((shift) => shift.slots);
}

export function findSlotByTime(slotsByShift, time) {
  if (!time) return null;
  return getAllSlots(slotsByShift).find((slot) => slot.time === time) ?? null;
}

export { parseLocalDateKey, toLocalDateKey };
