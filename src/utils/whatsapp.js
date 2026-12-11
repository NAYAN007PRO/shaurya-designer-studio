export const STUDIO_PHONE_DISPLAY = '+91 98989 26883';
export const STUDIO_PHONE_E164 = '919898926883';
export const STUDIO_SECONDARY_PHONE_DISPLAY = '+91 98987 13883';
export const STUDIO_SECONDARY_PHONE_E164 = '919898713883';
export const GOOGLE_MAPS_SHARE_URL = 'https://share.google/PCuObp0yuGGvNye8j';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Heritage+Arcade,+Kada+Circle,+Visnagar,+Gujarat+384315&output=embed';

/**
 * Build a properly encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${STUDIO_PHONE_E164}?text=${encoded}`;
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}
