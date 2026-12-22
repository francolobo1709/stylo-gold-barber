import { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import logo from './assets/logo-stylogold.png';
import { BARBERS, SHOP_INFO } from './config/barbers';
import { BarberCard } from './components/BarberCard';
import { BarberBooking } from './components/BarberBooking';
import { ShopInfoSection } from './components/ShopInfoSection';

export default function App() {
  const [selectedBarber, setSelectedBarber] = useState(null);

  const handleSelectBarber = (barber) => {
    setSelectedBarber(barber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedBarber(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-barber-bg text-barber-text">
      <main
        className={`mx-auto px-4 py-6 ${
          selectedBarber ? 'max-w-lg' : 'max-w-md sm:max-w-2xl'
        }`}
      >
        {/* Header institucional */}
        <header className="text-center pb-6 border-b border-barber-border mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-2">
            <img
              src={logo}
              alt="Logo de Stylo Gold Barber"
              className="w-16 h-16 object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.25)]"
            />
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
          <BarberBooking barber={selectedBarber} onBack={handleBack} />
        ) : (
          <section className="space-y-7">
            {/* Cards principales: los barberos primero */}
            <div className="space-y-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-gold-light">
                  Elegí tu barbero
                </h2>
                <p className="text-xs text-barber-muted mt-0.5">
                  Tocá la card de tu barbero para ver los servicios, precios y horarios
                  disponibles.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {BARBERS.map((barber) => (
                  <BarberCard
                    key={barber.id}
                    barber={barber}
                    onSelect={handleSelectBarber}
                  />
                ))}
              </div>
            </div>

            {/* Ubicación e Instagram */}
            <ShopInfoSection />

            {/* Footer institucional simple */}
            <footer className="pt-6 mt-6 border-t border-barber-border text-center text-xs text-barber-muted space-y-1">
              <p className="flex items-start justify-center gap-1.5 text-balance">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span>{SHOP_INFO.fullAddress}</span>
              </p>
              <p className="opacity-70">Solicitá tu turno por WhatsApp</p>
            </footer>
          </section>
        )}
      </main>
    </div>
  );
}
