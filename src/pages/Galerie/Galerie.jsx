import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALERIE_CATEGORIES } from '../../data/galerie';
import { getGalerie } from '../../services/galerieService';
import './Galerie.css';

export default function Galerie() {
  const [categorieActive, setCategorieActive] = useState('Tout');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = getGalerie();

  const itemsFiltres =
    categorieActive === 'Tout'
      ? items
      : items.filter((item) => item.categorie === categorieActive);

  const selectedItem = selectedIndex !== null ? itemsFiltres[selectedIndex] : null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + itemsFiltres.length) % itemsFiltres.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % itemsFiltres.length);
  };

  return (
    <div className="galerie-page">
      <section className="galerie-hero">
        <div className="container">
          <span className="section-eyebrow section-eyebrow--gold">Portfolio</span>
          <h1 className="galerie-hero__title">Nos Réalisations</h1>
          <p className="galerie-hero__subtitle">
            Découvrez le savoir-faire de DM Beauty à travers nos coiffures, tresses,
            brushings et mises en beauté.
          </p>
        </div>
      </section>

      <section className="galerie-content">
        <div className="container">
          <div className="galerie-filters" role="tablist" aria-label="Filtrer la galerie">
            {GALERIE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categorieActive === cat}
                onClick={() => {
                  setCategorieActive(cat);
                  setSelectedIndex(null);
                }}
                className={`galerie-filter-btn ${
                  categorieActive === cat ? 'galerie-filter-btn--active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="galerie-grid">
            {itemsFiltres.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="galerie-card"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Agrandir ${item.titre}`}
              >
                <img src={item.image} alt={item.titre} />
                <div className="galerie-card__overlay">
                  <span className="galerie-card__zoom">
                    <ZoomIn size={18} />
                  </span>
                  <div className="galerie-card__meta">
                    <span className="galerie-card__cat">{item.categorie}</span>
                    <h3>{item.titre}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="galerie-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.titre}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="galerie-lightbox__close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Fermer"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="galerie-lightbox__nav galerie-lightbox__nav--prev"
            onClick={handlePrev}
            aria-label="Photo précédente"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="galerie-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedItem.image} alt={selectedItem.titre} />
            <div className="galerie-lightbox__caption">
              <span>{selectedItem.categorie}</span>
              <h3>{selectedItem.titre}</h3>
              <p>{selectedItem.description}</p>
            </div>
          </div>

          <button
            type="button"
            className="galerie-lightbox__nav galerie-lightbox__nav--next"
            onClick={handleNext}
            aria-label="Photo suivante"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
}
