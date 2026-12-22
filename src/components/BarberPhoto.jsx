import { useState } from 'react';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

/**
 * Muestra la fotografía del barbero si existe en public/images/barberos/.
 * Si el archivo no existe o falla la carga, muestra un placeholder elegante
 * con las mismas proporciones para no romper el diseño.
 */
export function BarberPhoto({ barber, className = '', loading = 'lazy' }) {
  const [status, setStatus] = useState('loading');

  return (
    <div
      className={`relative overflow-hidden bg-barber-bg ${className}`}
      data-photo-path={barber.photoPath}
    >
      {/* Placeholder visible hasta que la fotografía real cargue correctamente */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-barber-surface via-barber-bg to-black px-3 text-center"
        aria-hidden={status === 'loaded'}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-base font-black tracking-wide text-gold">
          {getInitials(barber.name)}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
          {barber.name}
        </span>
        <span className="text-[10px] leading-tight text-barber-muted">
          Fotografía próximamente
        </span>
      </div>

      {status !== 'error' && (
        <img
          src={barber.photo}
          alt={`Fotografía de ${barber.name}`}
          loading={loading}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
