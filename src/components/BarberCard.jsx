import { ChevronRight, Scissors } from 'lucide-react';
import { BarberPhoto } from './BarberPhoto';

/**
 * Card principal de cada barbero, con su fotografía adelante.
 */
export function BarberCard({ barber, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(barber)}
      aria-label={`Solicitar turno con ${barber.name}`}
      className="group w-full rounded-3xl bg-barber-surface border border-gold-dark/50 p-3 text-left shadow-lg shadow-black/30 transition hover:border-gold active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <BarberPhoto
        barber={barber}
        loading="eager"
        className="aspect-[4/5] w-full rounded-2xl border border-gold-dark/40"
      />

      <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
        <div className="min-w-0">
          <h3 className="truncate text-base font-extrabold text-barber-text">
            {barber.name}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-barber-muted">
            <Scissors className="h-3.5 w-3.5 shrink-0 text-gold" />
            {barber.role}
          </p>
        </div>

        <span className="flex shrink-0 items-center gap-1 rounded-full bg-gold/15 border border-gold/40 px-2.5 py-1.5 text-[11px] font-bold text-gold-light transition group-hover:border-gold">
          Solicitar turno
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}
