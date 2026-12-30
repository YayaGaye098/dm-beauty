import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { getPrestations } from '../../services/prestationService';
import './Prestations.css';

const CATEGORIES = ['Tout', 'Coiffure', 'Coupe', 'Beauté'];

export default function Prestations() {
  const [categorieActive, setCategorieActive] = useState('Tout');
  const prestations = getPrestations();

  const prestationsFiltrees =
    categorieActive === 'Tout'
      ? prestations
      : prestations.filter((p) => p.categorie === categorieActive);

  return (
    <div className="prestations-page">
      <section className="prestations-hero">
        <div className="container">
          <span className="section-eyebrow section-eyebrow--gold">Carte des soins</span>
          <h1 className="prestations-hero__title">Nos Prestations</h1>
          <p className="prestations-hero__subtitle">
            Des prestations de coiffure et de maquillage pensées pour révéler votre éclat,
            avec des tarifs transparents et un savoir-faire artisanal.
          </p>
        </div>
      </section>

      <section className="prestations-content">
        <div className="container">
          <div className="prestations-filters" role="tablist" aria-label="Filtrer par catégorie">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categorieActive === cat}
                onClick={() => setCategorieActive(cat)}
                className={`prestations-filter-btn ${
                  categorieActive === cat ? 'prestations-filter-btn--active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="prestations-grid">
            {prestationsFiltrees.map((item) => (
              <article key={item.id} className="prestation-card">
                <div className="prestation-card__media">
                  {item.mediaType === 'video' ? (
                    <video src={item.image} muted loop autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <img src={item.image} alt={item.nom} />
                  )}
                  <span className="prestation-card__badge">{item.categorie}</span>
                </div>
                <div className="prestation-card__body">
                  <div>
                    <div className="prestation-card__header">
                      <h2>{item.nom}</h2>
                      <span className="prestation-card__price">{item.prixFormate}</span>
                    </div>
                    <p className="prestation-card__desc">{item.description}</p>
                  </div>

                  <div className="prestation-card__footer">
                    <span className="prestation-card__duration">
                      <Clock size={15} />
                      {item.duree}
                    </span>
                    <Link
                      to={`/reservation?service=${encodeURIComponent(item.nom)}`}
                      className="btn btn-primary"
                    >
                      Réserver
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
