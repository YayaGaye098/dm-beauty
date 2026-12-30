export const SALON_CONFIG = {
  name: 'DM Beauty',
  tagline: 'Maison de Coiffure & Beauté Féminine',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '221763176776',
  whatsappDefaultMessage:
    import.meta.env.VITE_WHATSAPP_DEFAULT_MESSAGE ||
    'Bonjour DM Beauty, je souhaiterais prendre un rendez-vous.',
  phones: ['+221 76 317 67 76', '+221 77 323 61 97'],
  address: 'Yeumbeul Bene Barack, quartier Mbaye Fall',
  hours: 'Mardi au dimanche, 12h00 à 20h00',
  closedDay: 'Lundi',
  openHour: 12,
  closeHour: 20,
};

export function buildWhatsAppUrl(message = SALON_CONFIG.whatsappDefaultMessage) {
  const cleanNumber = SALON_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
