import { ChevronRight } from 'lucide-react';

export function ServiceCategoryCard({ category, icon, onSelectService }) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-barber-surface border border-gold-dark/50 p-4 shadow-lg shadow-black/30">
      <header className="flex items-start gap-3 pb-3 border-b border-barber-border">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 border border-gold/40 text-gold">
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-black uppercase tracking-wide text-gold leading-tight">
            {category.title}
          </h2>
          <p className="mt-1 text-[11px] leading-relaxed text-barber-muted">
            {category.description}
          </p>
        </div>
      </header>

      <ul className="flex-1 divide-y divide-barber-border">
        {category.services.map((service) => (
          <li key={service.id}>
            <button
              type="button"
              onClick={() =>
                onSelectService({
                  ...service,
                  categoryId: category.id,
                  categoryTitle: category.title,
                })
              }
              aria-label={`Solicitar turno: ${service.name}, ${service.priceLabel}`}
              className="group flex min-h-[54px] w-full items-center justify-between gap-3 py-3 text-left transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
            >
              <span className="text-sm font-semibold text-barber-text">
                {service.name}
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="text-base font-black text-gold">
                  {service.priceLabel}
                </span>
                <ChevronRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="pt-3 text-[11px] text-barber-muted">
        Tocá un servicio para solicitar tu turno.
      </p>
    </article>
  );
}
