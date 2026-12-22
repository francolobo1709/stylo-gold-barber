import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MessageCircle,
  Moon,
  Scissors,
  Sun,
  Tag,
} from 'lucide-react';
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../config/barbers';
import { CALENDAR_MAX_DATE_KEY, SLOT_CONFIG } from '../config/schedule';
import { useNow, useToday } from '../hooks/useToday';
import {
  compareLocalDateKeys,
  formatFullDateEsAR,
  parseLocalDateKey,
  toLocalDateKey,
} from '../utils/date';
import {
  findNextWorkingDateKey,
  findSlotByTime,
  generateDaySlots,
  getEffectiveSchedule,
  isWorkingDate,
} from '../utils/schedule';
import { buildBookingMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BarberPhoto } from './BarberPhoto';
import { BookingCalendar } from './BookingCalendar';

export function BarberBooking({ barber, onBack }) {
  const today = useToday();
  const now = useNow();
  const todayKey = toLocalDateKey(today);

  const schedule = useMemo(() => getEffectiveSchedule(barber), [barber]);

  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    findNextWorkingDateKey(today, schedule, CALENDAR_MAX_DATE_KEY),
  );
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [clientName, setClientName] = useState('');
  const [copyStatus, setCopyStatus] = useState('idle');
  const [attemptedOpen, setAttemptedOpen] = useState(false);

  useEffect(() => {
    const parsed = parseLocalDateKey(selectedDateKey);
    const invalid =
      !selectedDateKey ||
      compareLocalDateKeys(selectedDateKey, todayKey) < 0 ||
      !parsed ||
      !isWorkingDate(parsed, schedule);

    if (invalid) {
      setSelectedDateKey(
        findNextWorkingDateKey(today, schedule, CALENDAR_MAX_DATE_KEY),
      );
      setSelectedTime(null);
      setAttemptedOpen(false);
    }
  }, [selectedDateKey, schedule, today, todayKey]);

  const slotsByShift = useMemo(() => {
    const date = parseLocalDateKey(selectedDateKey);
    if (!date) return [];
    return generateDaySlots(date, schedule, { now });
  }, [selectedDateKey, schedule, now]);

  const selectedSlot = useMemo(
    () => findSlotByTime(slotsByShift, selectedTime),
    [slotsByShift, selectedTime],
  );

  useEffect(() => {
    if (selectedTime && !selectedSlot) {
      setSelectedTime(null);
    }
  }, [selectedTime, selectedSlot]);

  const selectedService = useMemo(
    () => ALL_SERVICES.find((item) => item.id === selectedServiceId) ?? null,
    [selectedServiceId],
  );

  const selectedDate = parseLocalDateKey(selectedDateKey);
  const dateLabel = selectedDate ? formatFullDateEsAR(selectedDate) : '';
  const trimmedName = clientName.trim();

  const canSubmit = Boolean(
    selectedDateKey &&
      selectedSlot &&
      selectedService &&
      trimmedName.length >= 2,
  );

  const message = useMemo(() => {
    if (!canSubmit || !selectedSlot || !selectedService || !dateLabel) return '';
    return buildBookingMessage({
      barberName: barber.name,
      clientName: trimmedName,
      serviceName: selectedService.name,
      priceLabel: selectedService.priceLabel,
      dateLabel,
      startTime: selectedSlot.time,
      endTime: selectedSlot.endTime,
    });
  }, [
    canSubmit,
    barber.name,
    selectedSlot,
    selectedService,
    dateLabel,
    trimmedName,
  ]);

  const whatsappUrl = message
    ? buildWhatsAppUrl({ phone: barber.whatsapp, message })
    : '';

  const handleSelectService = (serviceId) => {
    setSelectedServiceId(serviceId);
    setAttemptedOpen(false);
    setCopyStatus('idle');
  };

  const handleSelectDate = (dateKey) => {
    setSelectedDateKey(dateKey);
    setSelectedTime(null);
    setAttemptedOpen(false);
    setCopyStatus('idle');
  };

  const handleSelectTime = (time) => {
    setSelectedTime(time);
    setAttemptedOpen(false);
    setCopyStatus('idle');
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit || !whatsappUrl) return;
    setAttemptedOpen(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!message) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = message;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!copied) throw new Error('No se pudo copiar');
      }
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  const displayDateLabel = dateLabel
    ? dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1)
    : '';

  return (
    <div className="space-y-6 pb-8">
      {/* Volver y barbero ya elegido */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-barber-muted hover:text-gold transition min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a barberos
        </button>

        <div className="flex items-center gap-3 rounded-2xl bg-barber-surface border border-gold-dark/40 p-3">
          <BarberPhoto
            barber={barber}
            loading="eager"
            className="h-20 w-16 shrink-0 rounded-xl border border-gold-dark/40"
          />
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-gold-light font-bold">
              Tu barbero
            </p>
            <h2 className="text-lg font-extrabold text-barber-text truncate">
              {barber.name}
            </h2>
            <p className="flex items-center gap-1.5 text-xs text-barber-muted">
              <Scissors className="h-3.5 w-3.5 shrink-0 text-gold" />
              {barber.role}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
        {/* 1. Servicio y precio */}
        <section className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold flex items-center gap-2">
            <Tag className="w-4 h-4" />
            1. Elegí tu servicio
          </h3>

          <div className="space-y-3">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl bg-barber-surface border border-barber-border p-3"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-light mb-2">
                  {category.title}
                </p>
                <div className="space-y-2">
                  {category.services.map((item) => {
                    const active = selectedServiceId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectService(item.id)}
                        aria-pressed={active}
                        aria-label={`Elegir servicio ${item.name}, ${item.priceLabel}`}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition ${
                          active
                            ? 'border-gold bg-gold/10 ring-1 ring-gold'
                            : 'border-barber-border bg-barber-bg hover:border-gold-dark'
                        }`}
                      >
                        <span className="text-sm font-semibold text-barber-text">
                          {item.name}
                        </span>
                        <span className="flex shrink-0 items-center gap-2">
                          <span className="text-base font-black text-gold">
                            {item.priceLabel}
                          </span>
                          {active && <Check className="h-4 w-4 text-gold" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Fecha */}
        <section className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            2. Elegí el día
          </h3>
          <BookingCalendar
            selectedDateKey={selectedDateKey}
            onSelectDate={handleSelectDate}
            schedule={schedule}
            today={today}
          />
        </section>

        {/* 3. Horario */}
        <section className="space-y-4">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold flex items-center gap-2">
            <Clock className="w-4 h-4" />
            3. Elegí el horario
          </h3>

          {slotsByShift.length === 0 ? (
            <p className="rounded-xl border border-barber-border bg-barber-surface p-4 text-sm text-barber-muted">
              No hay horarios habilitados para este día. Probá con otra fecha.
            </p>
          ) : (
            slotsByShift.map((shift) => (
              <div key={shift.id}>
                <p className="text-xs text-barber-muted flex items-center gap-1.5 mb-2">
                  {shift.id === 'manana' ? (
                    <Sun className="w-3.5 h-3.5 text-gold-light" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-gold-light" />
                  )}
                  {shift.label} ({shift.start} a {shift.end} hs)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {shift.slots.map((slot) => {
                    const active = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => handleSelectTime(slot.time)}
                        aria-pressed={active}
                        className={`min-h-[52px] py-1.5 px-1 rounded-xl text-sm font-semibold border transition flex flex-col items-center justify-center ${
                          active
                            ? 'bg-gold text-barber-bg border-gold'
                            : 'bg-barber-surface text-barber-text border-barber-border hover:border-gold-dark'
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span
                          className={`text-[10px] font-normal mt-0.5 ${
                            active ? 'text-barber-bg/80' : 'text-barber-muted'
                          }`}
                        >
                          hasta {slot.endTime}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}

          <p className="text-[11px] leading-relaxed text-barber-muted">
            Turnos de {SLOT_CONFIG.totalMinutes} min: {SLOT_CONFIG.serviceMinutes} min de
            atención + {SLOT_CONFIG.cleaningMinutes} min de limpieza. Los horarios son
            orientativos según la jornada del barbero; la disponibilidad se confirma por
            WhatsApp.
          </p>
        </section>

        {/* 4. Nombre del cliente */}
        <section className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold">
            4. Tus datos
          </h3>

          <div>
            <label
              htmlFor="booking-client-name"
              className="block text-xs text-barber-muted mb-1.5"
            >
              Nombre y apellido
            </label>
            <input
              id="booking-client-name"
              type="text"
              name="clientName"
              autoComplete="name"
              maxLength={80}
              placeholder="Tu nombre y apellido"
              value={clientName}
              onChange={(event) => {
                setClientName(event.target.value);
                setAttemptedOpen(false);
                setCopyStatus('idle');
              }}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-barber-surface border border-barber-border text-barber-text placeholder:text-barber-muted text-sm focus:outline-none focus:border-gold"
            />
            {trimmedName.length > 0 && trimmedName.length < 2 && (
              <p role="alert" className="mt-1.5 text-[11px] text-barber-red">
                Ingresá al menos 2 caracteres para tu nombre.
              </p>
            )}
          </div>
        </section>

        {/* 5. Resumen */}
        {selectedSlot && selectedDate && (
          <section className="space-y-4 rounded-2xl bg-barber-surface border border-gold-dark/50 p-4">
            <h3 className="text-xs uppercase tracking-wider text-gold font-bold">
              5. Revisá tu solicitud
            </h3>

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Barbero</dt>
                <dd className="text-barber-text font-semibold text-right">
                  {barber.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Servicio</dt>
                <dd className="text-barber-text font-semibold text-right">
                  {selectedService ? selectedService.name : 'Elegí un servicio en el paso 1'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Precio</dt>
                <dd className="text-gold font-black text-right">
                  {selectedService ? selectedService.priceLabel : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Fecha</dt>
                <dd className="text-barber-text font-semibold text-right">
                  {displayDateLabel}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Horario</dt>
                <dd className="text-barber-text font-semibold text-right">
                  {selectedSlot.time} a {selectedSlot.endTime} hs
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-barber-muted">Cliente</dt>
                <dd className="text-barber-text font-semibold text-right">
                  {trimmedName || 'Completá tu nombre'}
                </dd>
              </div>
            </dl>

            <p className="rounded-xl bg-gold/10 border border-gold/30 p-3 text-xs text-gold-light leading-relaxed">
              Tu turno quedará confirmado cuando el barbero responda por WhatsApp.
            </p>

            {canSubmit && message && (
              <div>
                <p className="text-[11px] uppercase tracking-wide text-barber-muted mb-1.5">
                  Mensaje que se abrirá en el WhatsApp de {barber.name}
                </p>
                <div className="whitespace-pre-wrap break-words rounded-xl bg-barber-bg border border-barber-border p-3 text-[11px] leading-relaxed text-barber-muted">
                  {message}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wide transition bg-gold text-barber-bg hover:bg-gold-dark disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar turno por WhatsApp
            </button>

            <p className="text-[11px] text-barber-muted leading-relaxed text-center">
              Al continuar se abrirá WhatsApp con el mensaje ya escrito. Recordá presionar
              enviar dentro del chat para completar la solicitud.
            </p>

            {canSubmit && whatsappUrl && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] text-barber-muted text-center">
                  ¿No se abrió WhatsApp? Podés abrir el enlace o copiar el mensaje.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-barber-border bg-barber-bg px-3 py-2 text-xs font-semibold text-gold-light hover:border-gold transition"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    Abrir enlace
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-barber-border bg-barber-bg px-3 py-2 text-xs font-semibold text-gold-light hover:border-gold transition"
                  >
                    {copyStatus === 'copied' ? (
                      <Check className="w-4 h-4 shrink-0" />
                    ) : (
                      <Copy className="w-4 h-4 shrink-0" />
                    )}
                    {copyStatus === 'copied' ? 'Mensaje copiado' : 'Copiar mensaje'}
                  </button>
                </div>

                {copyStatus === 'error' && (
                  <p role="alert" className="text-[11px] text-barber-red text-center">
                    No se pudo copiar automáticamente. Podés seleccionar y copiar el texto del
                    recuadro de arriba.
                  </p>
                )}

                {attemptedOpen && (
                  <p className="text-[11px] text-gold-light text-center leading-relaxed">
                    Se intentó abrir WhatsApp. Si no apareció, usá «Abrir enlace» o «Copiar
                    mensaje», y recordá enviar el mensaje manualmente.
                  </p>
                )}
              </div>
            )}
          </section>
        )}
      </form>
    </div>
  );
}
