import { Link } from 'react-router-dom';
import { MapPin, ExternalLink, PhoneCall } from 'lucide-react';
import { SALON_CONFIG, buildWhatsAppUrl } from '../../config/salonConfig';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="dm-footer">
      <div className="container dm-footer__grid">
        <div className="dm-footer__brand">
          <Link to="/" className="dm-footer__logo-wrap">
            <img
              src="/logo/logo-dm-beauty.png"
              alt="DM Beauty Logo"
              className="dm-footer__logo"
            />
            <div>
              <p className="dm-footer__brand-name">{SALON_CONFIG.name}</p>
              <p className="dm-footer__brand-sub">{SALON_CONFIG.tagline}</p>
            </div>
          </Link>
          <p className="dm-footer__desc">
            Un écrin de raffinement dédié à la coiffure et à la mise en beauté féminine.
          </p>
          <div className="dm-footer__socials" aria-label="Réseaux sociaux DM Beauty">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram DM Beauty"
              className="dm-footer__social-link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook DM Beauty"
              className="dm-footer__social-link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok DM Beauty"
              className="dm-footer__social-link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp DM Beauty"
              className="dm-footer__social-link"
            >
              <PhoneCall size={18} />
            </a>
          </div>
        </div>

        <div className="dm-footer__col">
          <h3 className="dm-footer__heading">Navigation</h3>
          <ul className="dm-footer__links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/prestations">Prestations</Link></li>
            <li><Link to="/galerie">Réalisations</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
            <li><Link to="/reservation">Réservation</Link></li>
            <li className="dm-footer__admin-link">
              <Link to="/admin">Administration</Link>
            </li>
          </ul>
        </div>

        <div className="dm-footer__col">
          <h3 className="dm-footer__heading">Informations</h3>
          <div className="dm-footer__info">
            <p>
              <span>Téléphone :</span>{' '}
              <a href={`tel:${SALON_CONFIG.phones[0].replace(/\s/g, '')}`}>
                {SALON_CONFIG.phones[0]}
              </a>{' '}
              /{' '}
              <a href={`tel:${SALON_CONFIG.phones[1].replace(/\s/g, '')}`}>
                {SALON_CONFIG.phones[1]}
              </a>
            </p>
            <p>
              <span>Adresse :</span> {SALON_CONFIG.address}
            </p>
            <p>
              <span>Horaires :</span> {SALON_CONFIG.hours}
            </p>
            <p>
              <span>Fermeture :</span> {SALON_CONFIG.closedDay}
            </p>
          </div>
        </div>

        <div className="dm-footer__col">
          <h3 className="dm-footer__heading">Localisation</h3>
          <div className="dm-footer__map-card">
            <div className="dm-footer__map-header">
              <MapPin size={20} className="dm-footer__map-icon" />
              <div>
                <p className="dm-footer__map-title">DM Beauty Salon</p>
                <p className="dm-footer__map-addr">{SALON_CONFIG.address}</p>
              </div>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                'Yeumbeul Bene Barack quartier Mbaye Fall Dakar'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="dm-footer__map-link"
            >
              <span>Voir sur Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="container dm-footer__bottom">
        <p>© {new Date().getFullYear()} {SALON_CONFIG.name}. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
