import { RESERVATIONS_INITIALES } from '../data/reservations';

const STORAGE_KEY = 'dm_beauty_reservations';

export const RESERVATION_STATUTS = ['En attente', 'Confirmée', 'Terminée', 'Annulée'];

export function getReservations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Fallback sur les données initiales
  }
  return RESERVATIONS_INITIALES;
}

export function saveReservations(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items;
}

export function addReservation(formData) {
  const list = getReservations();
  const nouvelle = {
    ...formData,
    id: `RES-${Math.floor(100 + Math.random() * 900)}`,
    statut: 'En attente',
    createdAt: new Date().toISOString(),
  };
  const updated = [nouvelle, ...list];
  saveReservations(updated);
  return nouvelle;
}

export function updateReservationStatut(id, statut) {
  const list = getReservations();
  const updated = list.map((res) => (res.id === id ? { ...res, statut } : res));
  saveReservations(updated);
  return updated;
}

export function deleteReservation(id) {
  const list = getReservations();
  const updated = list.filter((res) => res.id !== id);
  saveReservations(updated);
  return updated;
}
