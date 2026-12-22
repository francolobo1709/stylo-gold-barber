/**
 * Configuración global de turnos de Stylo Gold Barber.
 *
 * Los horarios de referencia son los que ya estaban definidos en la aplicación:
 * mañana 09:00 a 14:00 y tarde 17:30 a 23:00.
 * Los feriados y cierres se dejan vacíos hasta contar con los datos definitivos
 * del negocio. No se inventan fechas no laborables.
 */
export const SLOT_CONFIG = {
  serviceMinutes: 45,
  cleaningMinutes: 15,
  totalMinutes: 60,
  intervalMinutes: 60,
};

export const DEFAULT_WORK_SCHEDULE = {
  // 0 = domingo, 1 = lunes, ..., 6 = sábado.
  // Se mantiene la atención de lunes a domingo como comportamiento provisional existente.
  workingDays: [0, 1, 2, 3, 4, 5, 6],
  shifts: [
    { id: 'manana', label: 'Mañana', start: '09:00', end: '14:00' },
    { id: 'tarde', label: 'Tarde', start: '17:30', end: '23:00' },
  ],
  breaks: [
    // Descanso entre la jornada de mañana y la de tarde.
    { start: '14:00', end: '17:30' },
  ],
  // Fechas en formato YYYY-MM-DD. Completar con feriados/cierres reales.
  nonWorkingDays: [],
};

/**
 * Límite superior del calendario de solicitudes.
 * El calendario permite navegar desde el día actual hasta el 31/12/2028.
 */
export const CALENDAR_MAX_DATE_KEY = '2028-12-31';
