import { useState, useMemo } from 'react';
import { ArrowLeft, Calendar, Clock, MessageCircle, Sun, Moon } from 'lucide-react';
import { SERVICES } from '../config/barbers';

function getNextDays(count = 7) {
  const days = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString('es-AR', { weekday: 'short' }).replace('.', '');
    const dayNum = d.getDate();
    const label = d.toLocaleDateString('es-AR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    days.push({ iso, weekday, dayNum, label });
  }
  return days;
}

export function BarberBooking({ barber, onBack }) {
  const days = useMemo(() => getNextDays(7), []);
  const [selectedDay, setSelectedDay] = useState(days[0]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [clientName, setClientName] = useState('');

  const canSubmit = selectedDay && selectedTime && clientName.trim().length >= 2;

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    const message = [
      `Hola ${barber.name}! Quiero reservar un turno en *Stylo Gold Barber*:`,
      `• *Cliente:* ${clientName.trim()}`,
      `• *Servicio:* ${selectedService}`,
      `• *Día:* ${selectedDay.label}`,
      `• *Horario:* ${selectedTime} hs`,
      ``,
      `¿Me confirmás si está disponible?`,
    ].join('\n');

    const url = `https://wa.me/${barber.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Barra superior */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-barber-muted hover:text-gold transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a barberos
      </button>

      {/* Perfil del barbero */}
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-barber-surface border border-gold-dark/40">
        <img
          src={barber.photo}
          alt={barber.name}
          className="w-20 h-20 rounded-2xl object-cover border-2 border-gold"
        />
        <div>
          <h2 className="text-xl font-extrabold text-barber-text">{barber.name}</h2>
          <p className="text-sm text-barber-muted">{barber.role}</p>
        </div>
      </div>

      <form onSubmit={handleWhatsAppBooking} className="space-y-6">
        {/* Selector de fecha (scroll horizontal mobile) */}
        <section>
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4" />
            1. Elegí el día
          </h3>
          <div className="flex gap-2.5 overflow-x-auto pb-2">
            {days.map((day) => {
              const active = selectedDay.iso === day.iso;
              return (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => {
                    setSelectedDay(day);
                    setSelectedTime(null);
                  }}
                  className={`flex flex-col items-center justify-center min-w-[64px] py-2.5 rounded-xl border transition ${
                    active
                      ? 'bg-gold text-barber-bg border-gold font-bold'
                      : 'bg-barber-surface text-barber-text border-barber-border hover:border-gold-dark'
                  }`}
                >
                  <span className="text-[11px] uppercase opacity-80">{day.weekday}</span>
                  <span className="text-lg font-extrabold">{day.dayNum}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selector de horarios (Mañana / Tarde) */}
        <section className="space-y-4">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold flex items-center gap-2">
            <Clock className="w-4 h-4" />
            2. Elegí el horario
          </h3>

          <div>
            <p className="text-xs text-barber-muted flex items-center gap-1.5 mb-2">
              <Sun className="w-3.5 h-3.5 text-gold-light" />
              Por la mañana (09:00 a 14:00 hs)
            </p>
            <div className="grid grid-cols-4 gap-2">
              {barber.schedule.manana.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 rounded-xl text-sm font-semibold border transition ${
                    selectedTime === time
                      ? 'bg-gold text-barber-bg border-gold'
                      : 'bg-barber-surface text-barber-text border-barber-border hover:border-gold-dark'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-barber-muted flex items-center gap-1.5 mb-2">
              <Moon className="w-3.5 h-3.5 text-gold-light" />
              Por la tarde (17:30 a 23:00 hs)
            </p>
            <div className="grid grid-cols-4 gap-2">
              {barber.schedule.tarde.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 rounded-xl text-sm font-semibold border transition ${
                    selectedTime === time
                      ? 'bg-gold text-barber-bg border-gold'
                      : 'bg-barber-surface text-barber-text border-barber-border hover:border-gold-dark'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Servicio y nombre del cliente */}
        <section className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-gold font-bold">
            3. Tus datos
          </h3>

          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-barber-surface border border-barber-border text-barber-text text-sm focus:outline-none focus:border-gold"
          >
            {SERVICES.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Tu nombre y apellido"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-barber-surface border border-barber-border text-barber-text placeholder:text-barber-muted text-sm focus:outline-none focus:border-gold"
          />
        </section>

        {/* Botón CTA */}
        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wide transition bg-gold text-barber-bg hover:bg-gold-dark disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <MessageCircle className="w-5 h-5" />
          Confirmar turno por WhatsApp
        </button>
      </form>
    </div>
  );
}
