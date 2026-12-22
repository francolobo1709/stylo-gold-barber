import { ChevronRight, Scissors } from 'lucide-react';

export function BarberCard({ barber, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(barber)}
      className="w-full flex items-center gap-4 p-3.5 rounded-2xl bg-barber-surface border border-barber-border hover:border-gold active:scale-[0.98] transition text-left"
    >
      <img
        src={barber.photo}
        alt={barber.name}
        className="w-16 h-16 rounded-xl object-cover border border-gold-dark/60 shrink-0"
      />

      <div className="flex-1 min-w-0">
        <h3 className="text-barber-text font-bold text-base truncate">
          {barber.name}
        </h3>
        <p className="text-barber-muted text-xs flex items-center gap-1.5 mt-0.5 truncate">
          <Scissors className="w-3.5 h-3.5 text-gold shrink-0" />
          {barber.role}
        </p>
        <span className="inline-block mt-2 text-[11px] font-semibold text-gold-light bg-gold/10 px-2.5 py-0.5 rounded-full">
          Ver turnos disponibles
        </span>
      </div>

      <ChevronRight className="w-5 h-5 text-gold shrink-0" />
    </button>
  );
}
