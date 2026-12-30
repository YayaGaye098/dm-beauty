import { Link } from 'react-router-dom';
import { getPrestations } from '../../../services/prestationService';
import { getGalerie } from '../../../services/galerieService';
import { getReservations } from '../../../services/reservationService';

export default function Dashboard() {
  const prestations = getPrestations();
  const galerie = getGalerie();
  const reservations = getReservations();
  const enAttente = reservations.filter((r) => r.statut === 'En attente').length;
  const confirmees = reservations.filter((r) => r.statut === 'Confirmée').length;

  return (
    <div>
      <div className="admin-page-header">
        <h1>Tableau de bord</h1>
        <Link to="/admin/reservations" className="btn btn-primary">
          Gérer les réservations
        </Link>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span>Prestations actives</span>
          <strong>{prestations.length}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Photos en galerie</span>
          <strong>{galerie.length}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Demandes en attente</span>
          <strong>{enAttente}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Rendez-vous confirmés</span>
          <strong>{confirmees}</strong>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-page-header">
          <h2>Dernières demandes de réservation</h2>
          <Link to="/admin/reservations" className="home-section-link">
            Tout voir
          </Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Client(e)</th>
                <th>Prestation</th>
                <th>Date &amp; Heure</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {reservations.slice(0, 5).map((res) => (
                <tr key={res.id}>
                  <td>{res.nomComplet}</td>
                  <td>{res.prestation}</td>
                  <td>
                    {res.date} à {res.heure}
                  </td>
                  <td>
                    <span
                      className={`admin-badge ${
                        res.statut === 'Confirmée'
                          ? 'admin-badge--success'
                          : res.statut === 'Annulée'
                          ? 'admin-badge--error'
                          : 'admin-badge--warning'
                      }`}
                    >
                      {res.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
