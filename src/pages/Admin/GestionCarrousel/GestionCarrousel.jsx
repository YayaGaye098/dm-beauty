import { useState } from 'react';
import { Trash2, Plus, Upload } from 'lucide-react';
import { getHeroSlides, addHeroSlide, deleteHeroSlide } from '../../../services/heroService';

export default function GestionCarrousel() {
  const [slides, setSlides] = useState(() => getHeroSlides());
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    titre: '',
    videoUrl: '',
    poster: '/images/accueil/image_2.png',
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    if (!file.type.startsWith('video/')) {
      setError('Veuillez sélectionner un fichier vidéo valide (MP4, WebM, MOV...).');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setForm((prev) => ({
      ...prev,
      titre: prev.titre || file.name.replace(/\.[^/.]+$/, ''),
      videoUrl: objectUrl,
    }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.titre.trim() || !form.videoUrl.trim()) {
      setError('Veuillez renseigner un titre et sélectionner une vidéo.');
      return;
    }
    const updated = addHeroSlide(form);
    setSlides(updated);
    setForm({ titre: '', videoUrl: '', poster: '/images/accueil/image_2.png' });
    setError('');
  };

  const handleDelete = (id) => {
    const updated = deleteHeroSlide(id);
    setSlides(updated);
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Gestion du carrousel vidéo</h1>
      </div>

      <div className="admin-card">
        <h2>Ajouter une vidéo au carrousel</h2>
        <form onSubmit={handleAdd} style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <input
              type="text"
              placeholder="Titre de la vidéo"
              value={form.titre}
              onChange={(e) => setForm({ ...form, titre: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                border: '1px dashed var(--outline)',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: 'var(--surface)',
                fontSize: '14px',
              }}
            >
              <Upload size={16} />
              <span>Choisir une vidéo (PC / Téléphone)</span>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>
            <input
              type="text"
              placeholder="Ou coller une URL vidéo (.mp4)"
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
          </div>
          {error && (
            <p style={{ color: 'var(--error)', fontSize: '13px' }}>{error}</p>
          )}
          <div>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Ajouter la vidéo
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '16px',
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              style={{
                border: '1px solid var(--outline-variant)',
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <video
                src={slide.videoUrl}
                poster={slide.poster}
                muted
                controls
                style={{ width: '100%', height: '160px', objectFit: 'cover', background: '#050505' }}
              />
              <div
                style={{
                  padding: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <p style={{ fontWeight: 600, fontSize: '14px' }}>{slide.titre}</p>
                <button
                  type="button"
                  onClick={() => handleDelete(slide.id)}
                  aria-label={`Supprimer ${slide.titre}`}
                  style={{ background: 'transparent', border: 'none', color: 'var(--error)' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
