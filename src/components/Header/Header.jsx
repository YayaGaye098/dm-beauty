import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/prestations', label: 'Prestations' },
  { to: '/#nos-services', label: 'Nos Services' },
  { to: '/galerie', label: 'Réalisations' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/reservation', label: 'Réservation' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="dm-header">
      <div className="container dm-header__inner">
        <Link to="/" className="dm-header__brand" onClick={closeMenu}>
          <img
            src="/logo/logo-dm-beauty.png"
            alt="DM Beauty Logo"
            className="dm-header__logo"
          />
          <div className="dm-header__brand-text">
            <span className="dm-header__title">DM Beauty</span>
            <span className="dm-header__subtitle">Coiffure &amp; Beauté</span>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="dm-header__nav">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `dm-header__link ${isActive ? 'dm-header__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="dm-header__actions">
          <Link to="/reservation" className="btn btn-secondary dm-header__cta">
            Prendre rendez-vous
          </Link>
          <button
            type="button"
            className="dm-header__burger"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="dm-header__mobile-drawer">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `dm-header__mobile-link ${isActive ? 'dm-header__mobile-link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            onClick={closeMenu}
            className="btn btn-secondary dm-header__mobile-cta"
          >
            Prendre rendez-vous
          </Link>
        </div>
      )}
    </header>
  );
}
