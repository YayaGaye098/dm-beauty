import { GALERIE_INITIALE } from '../data/galerie';

const STORAGE_KEY = 'dm_beauty_galerie';

export function getGalerie() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Fallback sur les données initiales
  }
  return GALERIE_INITIALE;
}

export function saveGalerie(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items;
}

export function addGalerieItem(nouvelItem) {
  const list = getGalerie();
  const item = {
    ...nouvelItem,
    id: `gal-${Date.now()}`,
  };
  const updated = [item, ...list];
  saveGalerie(updated);
  return updated;
}

export function deleteGalerieItem(id) {
  const list = getGalerie();
  const updated = list.filter((item) => item.id !== id);
  saveGalerie(updated);
  return updated;
}
