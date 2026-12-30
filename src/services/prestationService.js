import { PRESTATIONS_INITIALES } from '../data/prestations';

const STORAGE_KEY = 'dm_beauty_prestations';

export function formatPrixFCFA(montant) {
  return `${Number(montant).toLocaleString('fr-FR')} FCFA`;
}

export function getPrestations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Fallback sur les données initiales
  }
  return PRESTATIONS_INITIALES;
}

export function savePrestations(prestations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prestations));
  return prestations;
}

export function addPrestation(nouvellePrestation) {
  const list = getPrestations();
  const item = {
    ...nouvellePrestation,
    id: `prest-${Date.now()}`,
    prix: Number(nouvellePrestation.prix),
    prixFormate: formatPrixFCFA(nouvellePrestation.prix),
  };
  const updated = [...list, item];
  savePrestations(updated);
  return updated;
}

export function updatePrestation(id, changes) {
  const list = getPrestations();
  const updated = list.map((item) => {
    if (item.id !== id) return item;
    const prix = changes.prix !== undefined ? Number(changes.prix) : item.prix;
    return {
      ...item,
      ...changes,
      prix,
      prixFormate: formatPrixFCFA(prix),
    };
  });
  savePrestations(updated);
  return updated;
}

export function deletePrestation(id) {
  const list = getPrestations();
  const updated = list.filter((item) => item.id !== id);
  savePrestations(updated);
  return updated;
}
