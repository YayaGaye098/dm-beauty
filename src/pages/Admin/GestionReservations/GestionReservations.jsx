import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  getReservations,
  updateReservationStatut,
  deleteReservation,
  RESERVATION_STATUTS,
} from '../../../services/reservationService';

export default function GestionReservations() {
  const [reservations, setReservations] = useState(() => getReservations());

  const handleStatutChange = (id, statut) => {
    const updated = updateReservationStatut(id, statut);
    setReservations(updated);
  };

  const handleDelete = (id) => {
    const updated = deleteReservation(id);
    setReservations(updated);
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Gestion des réservations</h1>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Client(e)</th>
                <th>Téléphone</th>
                <th>Prestation</th>
                <th>Date &amp; Heure</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((res) => (
                <tr key={res.id}>
                  <td>
                    <strong>{res.nomComplet}</strong>
                    {res.commentaire && (
                      <div style={{ fontSize: '12px', color: 'var(--on-surface-muted)' }}>
                        {res.commentaire}
                      </div>
                    )}
                  </td>
                  <td>{res.telephone}</td>
                  <td>{res.prestation}</td>
                  <td>
                    {res.date} à {res.heure}
                  </td>
                  <td>
                    <select
                      value={res.statut}
                      onChange={(e) => handleStatutChange(res.id, e.target.value)}
                      aria-label={`Statut pour ${res.nomComplet}`}
                      style={{
                        padding: '6px 10px',
                        border: '1px solid var(--outline-variant)',
                        borderRadius: '4px',
                      }}
                    >
                      {RESERVATION_STATUTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDelete(res.id)}
                      aria-label={`Supprimer la réservation de ${res.nomComplet}`}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--error)',
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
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
