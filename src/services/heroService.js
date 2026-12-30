const STORAGE_KEY = 'dm_beauty_hero_slides';

export const HERO_SLIDES_INITIAL = [
  {
    id: 'hero-1',
    titre: 'Coiffure Signature 1',
    videoUrl: '/videos/hero-1.mp4',
    poster: '/images/accueil/image_2.png',
  },
  {
    id: 'hero-2',
    titre: 'Coiffure Signature 2',
    videoUrl: '/videos/hero-2.mp4',
    poster: '/images/accueil/image_3.png',
  },
  {
    id: 'hero-3',
    titre: 'Coiffure Signature 3',
    videoUrl: '/videos/hero-3.mp4',
    poster: '/images/accueil/image_4.png',
  },
  {
    id: 'hero-4',
    titre: 'Coiffure Signature 4',
    videoUrl: '/videos/hero-4.mp4',
    poster: '/images/accueil/image_5.png',
  },
  {
    id: 'hero-5',
    titre: 'Brushing & Soins',
    videoUrl: '/videos/hero-5.mp4',
    poster: '/images/accueil/image_6.png',
  },
];

export function getHeroSlides() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Fallback
  }
  return HERO_SLIDES_INITIAL;
}

export function saveHeroSlides(slides) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
  return slides;
}

export function addHeroSlide(nouveauSlide) {
  const list = getHeroSlides();
  const item = {
    ...nouveauSlide,
    id: `hero-${Date.now()}`,
  };
  const updated = [...list, item];
  saveHeroSlides(updated);
  return updated;
}

export function deleteHeroSlide(id) {
  const list = getHeroSlides();
  const updated = list.filter((item) => item.id !== id);
  saveHeroSlides(updated);
  return updated;
}
