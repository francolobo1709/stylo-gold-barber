import { useState } from 'react';
import { Clock, MapPin, Crown } from 'lucide-react';
import { BARBERS, SHOP_INFO } from './config/barbers';
import { BarberCard } from './components/BarberCard';
import { BarberBooking } from './components/BarberBooking';
import { ShopInfoSection } from './components/ShopInfoSection';

export default function App() {
  const [selectedBarber, setSelectedBarber] = useState(null);

  return (
    <div className="min-h-screen bg-barber-bg text-barber-text">
      <main className="max-w-md mx-auto px-4 py-6">
        {/* Header institucional */}
        <header className="text-center pb-6 border-b border-barber-border mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 mb-3">
            <Crown className="w-6 h-6 text-gold" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-gold">
            {SHOP_INFO.name}
          </h1>
          <p className="text-xs text-barber-muted mt-1 flex items-center justify-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-light" />
            {SHOP_INFO.hours}
          </p>
        </header>

        {selectedBarber ? (
          <BarberBooking
            barber={selectedBarber}
            onBack={() => setSelectedBarber(null)}
          />
        ) : (
          <section className="space-y-5">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-gold-light">
                Elegí tu barbero
              </h2>
              <p className="text-xs text-barber-muted mt-0.5">
                Seleccioná un profesional para ver sus horarios y reservar.
              </p>
            </div>

            <div className="space-y-3">
              {BARBERS.map((barber) => (
                <BarberCard
                  key={barber.id}
                  barber={barber}
                  onSelect={setSelectedBarber}
                />
              ))}
            </div>

            {/* Sección institucional rápida: Maps, Instagram y Lista de precios */}
            <ShopInfoSection />

            {/* Footer institucional simple */}
            <footer className="pt-6 mt-6 border-t border-barber-border text-center text-xs text-barber-muted space-y-1">
              <p className="flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                {SHOP_INFO.address} · {SHOP_INFO.city}
              </p>
              <p className="opacity-70">¡Reservá tu turno sin esperas!</p>
            </footer>
          </section>
        )}
      </main>
    </div>
  );
}
