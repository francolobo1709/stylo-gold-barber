export function buildBookingMessage({
  barberName,
  clientName,
  serviceName,
  priceLabel,
  dateLabel,
  startTime,
  endTime,
}) {
  return [
    `Hola ${barberName}! Quiero solicitar un turno en *Stylo Gold Barber*:`,
    '',
    `• *Cliente:* ${clientName}`,
    `• *Barbero:* ${barberName}`,
    `• *Servicio:* ${serviceName}`,
    priceLabel ? `• *Precio:* ${priceLabel}` : null,
    `• *Fecha:* ${dateLabel}`,
    `• *Horario:* ${startTime} a ${endTime} hs`,
    '',
    '¿Podés confirmarme si el turno está disponible? Quedo esperando tu confirmación por WhatsApp.',
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function buildWhatsAppUrl({ phone, message }) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
