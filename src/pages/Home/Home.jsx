import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, Sparkles, Award, HeartHandshake } from 'lucide-react';
import { getPrestations } from '../../services/prestationService';
import { getGalerie } from '../../services/galerieService';
import { getHeroSlides } from '../../services/heroService';
import { SALON_CONFIG } from '../../config/salonConfig';
import './Home.css';

const SERVICES_EXPERTISE = [
  {
    titre: 'Maquillage Professionnel',
    description: 'Teint unifié, regard travaillé et tenue longue durée pour vos shootings et événements.',
    image: '/images/realisations/image_5.png',
  },
  {
    titre: 'Maquillage Cérémonie',
    description: 'Mise en beauté éclatante pour mariages, baptêmes, fiançailles et soirées.',
    image: '/images/realisations/image_9.png',
  },
  {
    titre: 'Tresses Africaines',
    description: 'Tresses nettes, nattes collées et styles traditionnels ou modernes.',
    image: '/images/realisations/image_3.png',
  },
  {
    titre: 'Pose d’ongles',
    description: 'Manucure soignée, gel, capsules et finitions élégantes.',
    image: '/images/prestations/image_2.png',
  },
  {
    titre: 'Pose de cils',
    description: 'Extension et rehaussement pour un regard intense et naturel.',
    image: '/images/prestations/image_4.png',
  },
  {
    titre: 'Fermeture & Fabrication de perruques',
    description: 'Confection sur mesure, pose invisible et entretien de perruques.',
    image: '/images/realisations/image_4.png',
  },
];

const AVANTAGES = [
  {
    icon: Sparkles,
    titre: 'Savoir-faire d’exception',
    description: 'Des gestes maîtrisés pour sublimer chaque texture de cheveux et chaque carnation.',
  },
  {
    icon: Award,
    titre: 'Produits sélectionnés',
    description: 'Des soins et finitions choisis pour préserver la santé et l’éclat de votre chevelure.',
  },
  {
    icon: HeartHandshake,
    titre: 'Accueil sur mesure',
    description: 'Une écoute attentive dans un cadre calme, élégant et pensé pour votre détente.',
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = getHeroSlides();
  const prestations = getPrestations().filter((p) => p.populaire).slice(0, 3);
  const realisations = getGalerie().slice(0, 4);

  useEffect(() => {
    if (!heroSlides.length) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const goToSlide = (index) => {
    if (!heroSlides.length) return;
    setCurrentSlide((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero__backdrop" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <video
              key={slide.id}
              src={slide.videoUrl}
              poster={slide.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className={`home-hero__slide ${
                index === currentSlide ? 'home-hero__slide--active' : ''
              }`}
            />
          ))}
          <div className="home-hero__overlay" />
        </div>

        <div className="container home-hero__content">
          <span className="section-eyebrow section-eyebrow--gold">
            {SALON_CONFIG.tagline}
          </span>
          <h1 className="home-hero__title">
            Révélez votre beauté, sublimez votre style.
          </h1>
          <p className="home-hero__ticker" key={currentSlide}>
            {heroSlides[currentSlide]?.accroche ||
              'Pour vos cérémonies : baptême, mariage, soirée...'}
          </p>
          <p className="home-hero__subtitle">
            DM Beauty est un espace raffiné dédié à la coiffure et à la beauté féminine,
            où chaque geste célèbre votre élégance naturelle.
          </p>

          <div className="home-hero__actions">
            <Link to="/prestations" className="btn btn-secondary">
              Découvrir nos prestations
            </Link>
            <Link to="/reservation" className="btn btn-outline-gold">
              Réserver maintenant
            </Link>
          </div>

          <div className="home-hero__controls">
            <button
              type="button"
              onClick={() => goToSlide(currentSlide - 1)}
              aria-label="Image précédente"
              className="home-hero__arrow"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="home-hero__dots" role="tablist" aria-label="Sélectionner une vidéo">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Slide ${index + 1}`}
                  onClick={() => goToSlide(index)}
                  className={`home-hero__dot ${
                    index === currentSlide ? 'home-hero__dot--active' : ''
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goToSlide(currentSlide + 1)}
              aria-label="Image suivante"
              className="home-hero__arrow"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION RAPIDE DU SALON */}
      <section className="home-intro">
        <div className="container home-intro__grid">
          <div>
            <span className="section-eyebrow">L’esprit DM Beauty</span>
            <h2 className="section-title">
              Un écrin pensé pour votre mise en beauté.
            </h2>
          </div>
          <div className="home-intro__body">
            <p className="home-intro__text">
              Dans une atmosphère apaisante et soignée, notre équipe vous accueille du
              mardi au dimanche pour des prestations de coiffure et de maquillage exécutées
              avec précision, douceur et exigence.
            </p>
            <div className="home-intro__meta">
              <div className="home-intro__hours">
                <Clock size={18} />
                <span>{SALON_CONFIG.hours}</span>
              </div>
              <Link to="/a-propos" className="home-intro__link">
                En savoir plus sur le salon
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRESTATIONS POPULAIRES */}
      <section className="home-services">
        <div className="container">
          <div className="home-section-header">
            <div>
              <span className="section-eyebrow">Nos signatures</span>
              <h2 className="section-title">Prestations populaires</h2>
            </div>
            <Link to="/prestations" className="home-section-link">
              Voir toutes les prestations
            </Link>
          </div>

          <div className="home-services__grid">
            {prestations.map((item) => (
              <article key={item.id} className="home-service-card">
                <div className="home-service-card__media">
                  {item.mediaType === 'video' ? (
                    <video src={item.image} muted loop autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <img src={item.image} alt={item.nom} />
                  )}
                </div>
                <div className="home-service-card__body">
                  <div>
                    <div className="home-service-card__top">
                      <h3>{item.nom}</h3>
                      <span className="home-service-card__price">{item.prixFormate}</span>
                    </div>
                    <p className="home-service-card__desc">{item.description}</p>
                  </div>
                  <div className="home-service-card__footer">
                    <Link
                      to={`/reservation?service=${encodeURIComponent(item.nom)}`}
                      className="btn btn-primary home-service-card__btn"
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

      {/* NOS SERVICES */}
      <section id="nos-services" className="home-expertise">
        <div className="container">
          <div className="home-section-header">
            <div>
              <span className="section-eyebrow">Savoir-faire</span>
              <h2 className="section-title">Nos Services</h2>
            </div>
            <Link to="/reservation" className="home-section-link">
              Prendre rendez-vous
            </Link>
          </div>

          <div className="home-expertise__grid">
            {SERVICES_EXPERTISE.map((service) => (
              <article key={service.titre} className="home-expertise-card">
                <div className="home-expertise-card__media">
                  <img src={service.image} alt={service.titre} />
                </div>
                <div className="home-expertise-card__body">
                  <h3>{service.titre}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DERNIÈRES RÉALISATIONS */}
      <section className="home-gallery">
        <div className="container">
          <div className="home-section-header">
            <div>
              <span className="section-eyebrow section-eyebrow--gold">Galerie</span>
              <h2 className="section-title home-gallery__title">Dernières réalisations</h2>
            </div>
            <Link to="/galerie" className="home-section-link home-section-link--gold">
              Explorer toute la galerie
            </Link>
          </div>

          <div className="home-gallery__grid">
            {realisations.map((item) => (
              <Link key={item.id} to="/galerie" className="home-gallery__card">
                <img src={item.image} alt={item.titre} />
                <div className="home-gallery__caption">
                  <span>{item.categorie}</span>
                  <p>{item.titre}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AVANTAGES DU SALON */}
      <section className="home-benefits">
        <div className="container">
          <div className="home-benefits__header">
            <span className="section-eyebrow">Pourquoi nous choisir</span>
            <h2 className="section-title">L’excellence au service de votre allure</h2>
          </div>

          <div className="home-benefits__grid">
            {AVANTAGES.map((avantage) => {
              const Icon = avantage.icon;
              return (
                <div key={avantage.titre} className="home-benefit-card">
                  <div className="home-benefit-card__icon">
                    <Icon size={24} />
                  </div>
                  <h3>{avantage.titre}</h3>
                  <p>{avantage.description}</p>
                </div>
              );
            })}
          </div>

          <div className="home-cta-banner">
            <div>
              <h3>Prête pour votre prochain rendez-vous ?</h3>
              <p>Réservez votre créneau en ligne ou contactez-nous directement sur WhatsApp.</p>
            </div>
            <Link to="/reservation" className="btn btn-secondary">
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
