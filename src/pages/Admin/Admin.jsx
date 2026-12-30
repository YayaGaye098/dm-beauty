import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Scissors,
  Image,
  Film,
  CalendarCheck,
  ArrowLeft,
  Menu,
  X,
  Info,
  LogOut,
} from 'lucide-react';
import { isAdminAuthenticated, logoutAdmin } from '../../services/authService';
import AdminLogin from './AdminLogin/AdminLogin';
import './Admin.css';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/admin/prestations', label: 'Prestations & Tarifs', icon: Scissors },
  { to: '/admin/galerie', label: 'Galerie', icon: Image },
  { to: '/admin/carrousel', label: 'Carrousel Vidéo', icon: Film },
  { to: '/admin/reservations', label: 'Réservations', icon: CalendarCheck },
];

export default function Admin() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [authenticated, setAuthenticated] = useState(() => isAdminAuthenticated());

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  const handleLogout = () => {
    logoutAdmin();
    setAuthenticated(false);
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__header">
          <Link to="/" className="admin-sidebar__brand">
            <img src="/logo/logo-dm-beauty.png" alt="DM Beauty" />
            <div>
              <span>DM Beauty</span>
              <small>Administration</small>
            </div>
          </Link>
          <button
            type="button"
            className="admin-sidebar__close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Fermer le menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-sidebar__nav" aria-label="Navigation administration">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? 'admin-nav-link--active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <button
            type="button"
            onClick={handleLogout}
            className="admin-back-link"
            style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left' }}
          >
            <LogOut size={16} />
            <span>Se déconnecter</span>
          </button>
          <Link to="/" className="admin-back-link">
            <ArrowLeft size={16} />
            <span>Retour au site public</span>
          </Link>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-topbar__burger"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? 'Fermer le menu administration' : 'Ouvrir le menu administration'}
            aria-expanded={sidebarOpen}
          >
            <Menu size={22} />
          </button>
          <div className="admin-topbar__notice">
            <Info size={16} />
            <span>
              Mode interface locale (sans authentification serveur) — prêt pour connexion API/BDD.
            </span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
