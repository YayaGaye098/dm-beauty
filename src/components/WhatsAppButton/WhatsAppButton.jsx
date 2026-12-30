import { buildWhatsAppUrl } from '../../config/salonConfig';
import './WhatsAppButton.css';

export default function WhatsAppButton({ message }) {
  const url = buildWhatsAppUrl(message);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter DM Beauty sur WhatsApp"
      className="dm-whatsapp-fab"
      title="Discuter sur WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="dm-whatsapp-fab__icon" aria-hidden="true">
        <path d="M12.03 2C6.5 2 2 6.5 2 12.03c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.98 9.98 0 0 0 4.94 1.3c5.53 0 10.03-4.5 10.03-10.03C22.06 6.5 17.56 2 12.03 2zm5.82 14.17c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.13.07.73-.17 1.41z" />
      </svg>
    </a>
  );
}
