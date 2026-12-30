import { useState } from 'react';
import { Trash2, Plus, Upload, Star } from 'lucide-react';
import {
  getPrestations,
  addPrestation,
  updatePrestation,
  deletePrestation,
} from '../../../services/prestationService';

export default function GestionPrestations() {
  const [prestations, setPrestations] = useState(() => getPrestations());
  const [form, setForm] = useState({
    nom: '',
    prix: '',
    categorie: 'Coiffure',
    duree: '45 min',
    description: '',
    image: '/images/prestations/image_2.png',
    mediaType: 'image',
    populaire: false,
  });

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith('video/')) {
      const videoUrl = URL.createObjectURL(file);
      setForm((prev) => ({ ...prev, image: videoUrl, mediaType: 'video' }));
      return;
    }

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          image: typeof reader.result === 'string' ? reader.result : prev.image,
          mediaType: 'image',
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.prix) return;
    const updated = addPrestation(form);
    setPrestations(updated);
    setForm({
      nom: '',
      prix: '',
      categorie: 'Coiffure',
      duree: '45 min',
      description: '',
      image: '/images/prestations/image_2.png',
      mediaType: 'image',
      populaire: false,
    });
  };

  const handleTogglePopulaire = (id, current) => {
    const updated = updatePrestation(id, { populaire: !current });
    setPrestations(updated);
  };

  const handlePriceChange = (id, nouveauPrix) => {
    const updated = updatePrestation(id, { prix: Number(nouveauPrix) || 0 });
    setPrestations(updated);
  };

  const handleDelete = (id) => {
    const updated = deletePrestation(id);
    setPrestations(updated);
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Gestion des prestations &amp; tarifs</h1>
      </div>

      <div className="admin-card">
        <h2>Ajouter une prestation</h2>
        <form onSubmit={handleAdd} style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            <input
              type="text"
              placeholder="Nom de la prestation"
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
            <input
              type="number"
              placeholder="Prix (FCFA)"
              value={form.prix}
              onChange={(e) => setForm({ ...form, prix: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
            <select
              value={form.categorie}
              onChange={(e) => setForm({ ...form, categorie: e.target.value })}
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            >
              <option value="Coiffure">Coiffure</option>
              <option value="Coupe">Coupe</option>
              <option value="Beauté">Beauté</option>
            </select>
            <input
              type="text"
              placeholder="Durée (ex: 45 min)"
              value={form.duree}
              onChange={(e) => setForm({ ...form, duree: e.target.value })}
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
          </div>
          <input
            type="text"
            placeholder="Description courte"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                border: '1px dashed var(--outline)',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <Upload size={16} />
              <span>Photo ou vidéo (PC / Téléphone)</span>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleMediaUpload}
                style={{ display: 'none' }}
              />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.populaire}
                onChange={(e) => setForm({ ...form, populaire: e.target.checked })}
              />
              <span>Prestation populaire (affichée à l'accueil)</span>
            </label>
          </div>
          <div>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Ajouter
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Prestation</th>
                <th>Catégorie</th>
                <th>Durée</th>
                <th>Tarif (FCFA)</th>
                <th>Populaire</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prestations.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.nom}</strong>
                  </td>
                  <td>{item.categorie}</td>
                  <td>{item.duree}</td>
                  <td>
                    <input
                      type="number"
                      value={item.prix}
                      onChange={(e) => handlePriceChange(item.id, e.target.value)}
                      aria-label={`Tarif pour ${item.nom}`}
                      style={{
                        width: '120px',
                        padding: '6px 8px',
                        border: '1px solid var(--outline-variant)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleTogglePopulaire(item.id, item.populaire)}
                      aria-label={`Basculer populaire pour ${item.nom}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        border: '1px solid var(--outline-variant)',
                        background: item.populaire ? 'var(--secondary)' : 'transparent',
                        color: item.populaire ? 'var(--on-secondary)' : 'var(--on-surface-muted)',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}
                    >
                      <Star size={14} />
                      {item.populaire ? 'Oui' : 'Non'}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Supprimer ${item.nom}`}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--error)',
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
