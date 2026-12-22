import { useState } from 'react';
import { MapPin, Tag, ChevronDown, ExternalLink } from 'lucide-react';
import { PRICE_LIST, SHOP_INFO } from '../config/barbers';

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ShopInfoSection() {
  const [showPrices, setShowPrices] = useState(false);

  return (
    <section aria-label="Información del local" className="space-y-3 pt-2">
      {/* Accesos rápidos: Ubicación e Instagram */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={SHOP_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 p-3 rounded-xl bg-barber-surface border border-barber-border hover:border-gold active:scale-[0.98] transition"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gold/10 text-gold shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-barber-text truncate">Cómo llegar</p>
              <p className="text-[11px] text-barber-muted truncate">Google Maps</p>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-barber-muted shrink-0" />
        </a>

        <a
          href={SHOP_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 p-3 rounded-xl bg-barber-surface border border-barber-border hover:border-gold active:scale-[0.98] transition"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gold/10 text-gold shrink-0">
              <InstagramIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-barber-text truncate">Instagram</p>
              <p className="text-[11px] text-barber-muted truncate">
                {SHOP_INFO.instagramHandle}
              </p>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-barber-muted shrink-0" />
        </a>
      </div>

      {/* Acordeón de lista de precios */}
      <div className="rounded-2xl bg-barber-surface border border-barber-border overflow-hidden">
        <button
          type="button"
          onClick={() => setShowPrices((prev) => !prev)}
          aria-expanded={showPrices}
          className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-barber-border/20 transition"
        >
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-light">
            <Tag className="w-4 h-4 text-gold" />
            Lista de precios
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gold transition-transform duration-200 ${
              showPrices ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showPrices && (
          <ul className="divide-y divide-barber-border border-t border-barber-border px-4">
            {PRICE_LIST.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <div>
                  <p className="font-semibold text-barber-text">{item.name}</p>
                  <p className="text-[11px] text-barber-muted">{item.duration}</p>
                </div>
                <span className="font-extrabold text-gold">{item.price}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
