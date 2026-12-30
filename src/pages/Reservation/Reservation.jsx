import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Clock, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { getPrestations } from '../../services/prestationService';
import { addReservation } from '../../services/reservationService';
import { buildWhatsAppUrl, SALON_CONFIG } from '../../config/salonConfig';
import './Reservation.css';

const CRENEAUX_HORAIRES = [
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
];

export default function Reservation() {
  const [searchParams] = useSearchParams();
  const prestations = getPrestations();
  const defaultService = searchParams.get('service') || (prestations[0]?.nom ?? '');

  const [formData, setFormData] = useState({
    nomComplet: '',
    telephone: '',
    prestation: defaultService,
    date: '',
    heure: '14:00',
    commentaire: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const isMonday = (dateStr) => {
    if (!dateStr) return false;
    const [year, month, day] = dateStr.split('-').map(Number);
    const d = new Date(year, month - 1, day);
    return d.getDay() === 1;
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nomComplet.trim()) {
      newErrors.nomComplet = 'Veuillez renseigner votre nom complet.';
    }

    if (!formData.telephone.trim() || formData.telephone.replace(/\D/g, '').length < 8) {
      newErrors.telephone = 'Veuillez renseigner un numéro de téléphone valide.';
    }

    if (!formData.prestation) {
      newErrors.prestation = 'Veuillez sélectionner une prestation.';
    }

    if (!formData.date) {
      newErrors.date = 'Veuillez choisir une date souhaitée.';
    } else if (isMonday(formData.date)) {
      newErrors.date = 'Le salon est fermé le lundi. Veuillez choisir un jour du mardi au dimanche.';
    }

    if (!formData.heure) {
      newErrors.heure = 'Veuillez sélectionner une heure souhaitée.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildReservationMessage = (data) => {
    return [
      'Bonjour DM Beauty, je souhaite effectuer une demande de rendez-vous :',
      `- Nom : ${data.nomComplet}`,
      `- Téléphone : ${data.telephone}`,
      `- Prestation : ${data.prestation}`,
      `- Date souhaitée : ${data.date}`,
      `- Heure souhaitée : ${data.heure}`,
      data.commentaire ? `- Commentaire : ${data.commentaire}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const saved = addReservation(formData);
    const whatsappUrl = buildWhatsAppUrl(buildReservationMessage(formData));
    setSubmittedRequest({ ...saved, whatsappUrl });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="reservation-page">
      <section className="reservation-hero">
        <div className="container">
          <span className="section-eyebrow section-eyebrow--gold">Rendez-vous</span>
          <h1 className="reservation-hero__title">Réserver une prestation</h1>
          <p className="reservation-hero__subtitle">
            Choisissez votre prestation et votre créneau. Votre demande sera préparée pour
            envoi direct sur WhatsApp afin de confirmer votre disponibilité.
          </p>
        </div>
      </section>

      <section className="reservation-content">
        <div className="container reservation-grid">
          <div className="reservation-form-card">
            {submittedRequest ? (
              <div className="reservation-success">
                <CheckCircle2 size={36} className="reservation-success__icon" />
                <h2>Demande préparée</h2>
                <p>
                  Votre demande de rendez-vous pour <strong>{submittedRequest.prestation}</strong> le{' '}
                  <strong>{submittedRequest.date}</strong> à <strong>{submittedRequest.heure}</strong> a
                  été enregistrée localement. Finalisez l’envoi sur WhatsApp pour confirmation par le salon.
                </p>
                <div className="reservation-success__actions">
                  <a
                    href={submittedRequest.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Send size={16} />
                    Ouvrir WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSubmittedRequest(null)}
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="reservation-form">
                <div className="reservation-field">
                  <label htmlFor="nomComplet">Nom complet *</label>
                  <input
                    id="nomComplet"
                    name="nomComplet"
                    type="text"
                    placeholder="Ex : Aminata Diallo"
                    value={formData.nomComplet}
                    onChange={handleChange}
                  />
                  {errors.nomComplet && (
                    <span className="reservation-error">
                      <AlertCircle size={14} /> {errors.nomComplet}
                    </span>
                  )}
                </div>

                <div className="reservation-field">
                  <label htmlFor="telephone">Téléphone *</label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    placeholder="Ex : +221 77 123 45 67"
                    value={formData.telephone}
                    onChange={handleChange}
                  />
                  {errors.telephone && (
                    <span className="reservation-error">
                      <AlertCircle size={14} /> {errors.telephone}
                    </span>
                  )}
                </div>

                <div className="reservation-field">
                  <label htmlFor="prestation">Prestation *</label>
                  <select
                    id="prestation"
                    name="prestation"
                    value={formData.prestation}
                    onChange={handleChange}
                  >
                    {prestations.map((p) => (
                      <option key={p.id} value={p.nom}>
                        {p.nom} — {p.prixFormate}
                      </option>
                    ))}
                  </select>
                  {errors.prestation && (
                    <span className="reservation-error">
                      <AlertCircle size={14} /> {errors.prestation}
                    </span>
                  )}
                </div>

                <div className="reservation-row">
                  <div className="reservation-field">
                    <label htmlFor="date">Date souhaitée *</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={handleChange}
                    />
                    {errors.date && (
                      <span className="reservation-error">
                        <AlertCircle size={14} /> {errors.date}
                      </span>
                    )}
                  </div>

                  <div className="reservation-field">
                    <label htmlFor="heure">Heure souhaitée *</label>
                    <select
                      id="heure"
                      name="heure"
                      value={formData.heure}
                      onChange={handleChange}
                    >
                      {CRENEAUX_HORAIRES.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                    {errors.heure && (
                      <span className="reservation-error">
                        <AlertCircle size={14} /> {errors.heure}
                      </span>
                    )}
                  </div>
                </div>

                <div className="reservation-field">
                  <label htmlFor="commentaire">Commentaire (optionnel)</label>
                  <textarea
                    id="commentaire"
                    name="commentaire"
                    rows="3"
                    placeholder="Précisions sur vos cheveux, mèches ou attentes..."
                    value={formData.commentaire}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary reservation-submit">
                  <Send size={16} />
                  Envoyer la demande via WhatsApp
                </button>
              </form>
            )}
          </div>

          <aside className="reservation-info">
            <div className="reservation-info__card">
              <h3>Horaires d’ouverture</h3>
              <div className="reservation-info__item">
                <Calendar size={18} />
                <div>
                  <strong>Mardi au Dimanche</strong>
                  <p>Fermé le lundi</p>
                </div>
              </div>
              <div className="reservation-info__item">
                <Clock size={18} />
                <div>
                  <strong>12h00 à 20h00</strong>
                  <p>Dernier créneau conseillé à 19h30</p>
                </div>
              </div>
            </div>

            <div className="reservation-info__card reservation-info__card--dark">
              <h3>Information importante</h3>
              <p>
                L’envoi du formulaire prépare votre demande sur WhatsApp. La confirmation
                définitive de votre créneau vous est communiquée directement par l’équipe{' '}
                {SALON_CONFIG.name}.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
