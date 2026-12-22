import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import { SHOP_INFO } from '../config/barbers';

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
  return (
    <section aria-label="Información del local" className="space-y-3 pt-2">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-barber-surface border border-barber-border p-4">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gold/10 text-gold shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-light">
                Ubicación
              </p>
              <p className="mt-1 text-sm text-barber-text leading-relaxed">
                {SHOP_INFO.fullAddress}
              </p>
            </div>
          </div>
          <a
            href={SHOP_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-gold/15 border border-gold/40 px-3 py-2 text-xs font-bold text-gold-light hover:border-gold transition"
          >
            <Navigation className="w-4 h-4 shrink-0" />
            Cómo llegar
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-barber-surface border border-barber-border p-4">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gold/10 text-gold shrink-0">
              <InstagramIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-light">
                Instagram
              </p>
              <p className="mt-1 text-sm font-semibold text-barber-text break-words">
                {SHOP_INFO.instagramHandle}
              </p>
            </div>
          </div>
          <a
            href={SHOP_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-barber-bg border border-barber-border px-3 py-2 text-xs font-bold text-gold-light hover:border-gold transition"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            Ver perfil de Instagram
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
          </a>
        </div>
      </div>
    </section>
  );
}
