import { DEFAULT_WORK_SCHEDULE } from './schedule.js';

export function formatPrice(amount) {
  return `$${new Intl.NumberFormat('es-AR').format(amount)}`;
}

/**
 * Las dos cards principales de la aplicación.
 * Cada una agrupa sus servicios con el precio actualizado.
 */
export const SERVICE_CATEGORIES = [
  {
    id: 'cortes',
    title: 'Cortes y combinaciones',
    description: 'Cortes clásicos, fade y combinaciones con barba o ceja.',
    services: [
      {
        id: 'corte-fade',
        name: 'Corte fade',
        price: 12000,
        priceLabel: formatPrice(12000),
      },
      {
        id: 'corte-clasico',
        name: 'Corte clásico',
        price: 12000,
        priceLabel: formatPrice(12000),
      },
      {
        id: 'corte-barba',
        name: 'Corte + barba',
        price: 14000,
        priceLabel: formatPrice(14000),
      },
      {
        id: 'corte-ceja',
        name: 'Corte + ceja',
        price: 13000,
        priceLabel: formatPrice(13000),
      },
      {
        id: 'corte-completo',
        name: 'Corte completo',
        price: 15000,
        priceLabel: formatPrice(15000),
      },
    ],
  },
  {
    id: 'perfilados',
    title: 'Perfilados',
    description: 'Perfilado de barba y perfilado de ceja.',
    services: [
      {
        id: 'perfilado-barba',
        name: 'Perfilado de barba',
        price: 3000,
        priceLabel: formatPrice(3000),
      },
      {
        id: 'perfilado-ceja',
        name: 'Perfilado de ceja',
        price: 2000,
        priceLabel: formatPrice(2000),
      },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categoryId: category.id,
    categoryTitle: category.title,
  })),
);

export const SHOP_INFO = {
  name: 'STYLO GOLD BARBER',
  address: 'Rene Dr, Av. Dr. René Favaloro 5725',
  city: 'Santiago del Estero, G4200, Argentina',
  fullAddress:
    'Rene Dr, Av. Dr. René Favaloro 5725, Santiago del Estero, G4200, Argentina',
  hours: '09:00 a 14:00 hs · 17:30 a 23:00 hs',
  googleMapsUrl:
    'https://maps.google.com/maps/search/Stylo%20Gold%20Barber/@-27.84736962,-64.26327783,17z?hl=es',
  instagramUrl: 'https://www.instagram.com/stylogold.barbersh/',
  instagramHandle: '@Stylogold.barbersh',
};

/**
 * Barberos del local. Cada uno usa su propia configuración de horarios
 * (schedule) para calcular su disponibilidad de forma independiente.
 *
 * Fotografías:
 * - public/images/barberos/luka-yegros.jpg
 * - public/images/barberos/alejo-torrilla.jpg
 */
export const BARBERS = [
  {
    id: 'luka-yegros',
    name: 'Luka Yegros',
    role: 'Barbero',
    phone: '3854854608',
    whatsapp: '5493854854608',
    whatsappUrl: 'https://wa.me/5493854854608',
    photo: './images/barberos/luka-yegros.jpg',
    photoPath: 'public/images/barberos/luka-yegros.jpg',
    schedule: DEFAULT_WORK_SCHEDULE,
  },
  {
    id: 'alejo-torrilla',
    name: 'Alejo Torrilla',
    role: 'Barbero',
    phone: '3855853097',
    whatsapp: '5493855853097',
    whatsappUrl: 'https://wa.me/5493855853097',
    photo: './images/barberos/alejo-torrilla.jpg',
    photoPath: 'public/images/barberos/alejo-torrilla.jpg',
    schedule: DEFAULT_WORK_SCHEDULE,
  },
];
