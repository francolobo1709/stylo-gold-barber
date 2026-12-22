export const DEFAULT_SCHEDULE = {
  manana: ['09:00', '09:45', '10:30', '11:15', '12:00', '12:45', '13:30'],
  tarde: ['17:30', '18:15', '19:00', '19:45', '20:30', '21:15', '22:00', '22:30'],
};

export const SERVICES = [
  'Corte Clásico',
  'Corte + Barba',
  'Fade / Degradado',
  'Perfilado de Barba',
];

export const PRICE_LIST = [
  { id: 'srv-1', name: 'Corte Clásico', duration: '35 min', price: '$10.000' },
  { id: 'srv-2', name: 'Fade / Degradado', duration: '45 min', price: '$12.000' },
  { id: 'srv-3', name: 'Corte + Barba', duration: '60 min', price: '$15.000' },
  { id: 'srv-4', name: 'Perfilado de Barba', duration: '25 min', price: '$7.000' },
];

export const SHOP_INFO = {
  name: 'STYLO GOLD BARBER',
  address: 'Tu dirección acá',
  city: 'Santiago del Estero',
  hours: '09:00 a 14:00 hs · 17:30 a 23:00 hs',
  googleMapsUrl: 'https://maps.google.com/?q=Santiago+del+Estero+Argentina',
  instagramUrl: 'https://instagram.com/stylogoldbarber',
  instagramHandle: '@stylogoldbarber',
};

export const BARBERS = [
  {
    id: 'barber-1',
    name: 'Matías Gómez',
    role: 'Master Barber · Fade & Diseños',
    whatsapp: '5493855000001',
    photo: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&q=80',
    schedule: DEFAULT_SCHEDULE,
  },
  {
    id: 'barber-2',
    name: 'Lucas Fernández',
    role: 'Barbero · Clásicos & Barba',
    whatsapp: '5493855000002',
    photo: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80',
    schedule: DEFAULT_SCHEDULE,
  },
  {
    id: 'barber-3',
    name: 'Franco Díaz',
    role: 'Estilista · Tijera & Color',
    whatsapp: '5493855000003',
    photo: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80',
    schedule: DEFAULT_SCHEDULE,
  },
];
