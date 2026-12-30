import { Link } from 'react-router-dom';
import { Sparkles, Clock, MapPin, Phone } from 'lucide-react';
import { SALON_CONFIG } from '../../config/salonConfig';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <span className="section-eyebrow section-eyebrow--gold">La Maison</span>
          <h1 className="about-hero__title">À propos de DM Beauty</h1>
          <p className="about-hero__subtitle">
            Une maison de coiffure et de beauté dédiée aux femmes, alliant savoir-faire
            artisanal, écoute et élégance contemporaine.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="container about-story__grid">
          <div className="about-story__media">
            <img src="/images/apropos/image_2.png" alt="Salon DM Beauty" />
          </div>
          <div className="about-story__content">
            <span className="section-eyebrow">Notre philosophie</span>
            <h2 className="section-title">Sublimer chaque femme avec douceur et précision.</h2>
            <p>
              Chez <strong>DM Beauty</strong>, chaque rendez-vous est pensé comme une parenthèse
              de sérénité. Nous mettons notre expertise au service de votre style, qu’il s’agisse
              d’un brushing soyeux, de tresses structurées, d’un ponytail haute finition ou d’un
              maquillage lumineux.
            </p>
            <p>
              Notre exigence repose sur le respect du cheveu naturel, la propreté irréprochable
              de notre espace et un accueil chaleureux au cœur de Yeumbeul Bene Barack.
            </p>
            <div className="about-story__actions">
              <Link to="/prestations" className="btn btn-primary">
                Découvrir nos prestations
              </Link>
              <Link to="/reservation" className="btn btn-secondary">
                Prendre rendez-vous
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container about-values__grid">
          <div className="about-value-card">
            <Sparkles size={22} />
            <h3>Excellence &amp; Finition</h3>
            <p>Des gestes précis et des produits sélectionnés pour un résultat durable.</p>
          </div>
          <div className="about-value-card">
            <Clock size={22} />
            <h3>Horaires d’ouverture</h3>
            <p>{SALON_CONFIG.hours}. Fermé le {SALON_CONFIG.closedDay.toLowerCase()}.</p>
          </div>
          <div className="about-value-card">
            <MapPin size={22} />
            <h3>Localisation</h3>
            <p>{SALON_CONFIG.address}</p>
          </div>
          <div className="about-value-card">
            <Phone size={22} />
            <h3>Contact direct</h3>
            <p>{SALON_CONFIG.phones.join(' / ')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
