import { useState } from 'react';
import { Trash2, Plus, Upload } from 'lucide-react';
import { getGalerie, addGalerieItem, deleteGalerieItem } from '../../../services/galerieService';

export default function GestionGalerie() {
  const [items, setItems] = useState(() => getGalerie());
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    titre: '',
    categorie: 'Brushing',
    image: '',
    description: '',
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    if (!file.type.startsWith('image/')) {
      setError('Veuillez sélectionner un fichier image valide (JPG, PNG, WebP...).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        titre: prev.titre || file.name.replace(/\.[^/.]+$/, ''),
        image: typeof reader.result === 'string' ? reader.result : '',
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.titre.trim() || !form.image.trim()) {
      setError('Veuillez renseigner un titre et sélectionner une image.');
      return;
    }
    const updated = addGalerieItem(form);
    setItems(updated);
    setForm({
      titre: '',
      categorie: 'Brushing',
      image: '',
      description: '',
    });
    setError('');
  };

  const handleDelete = (id) => {
    const updated = deleteGalerieItem(id);
    setItems(updated);
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Gestion de la galerie</h1>
      </div>

      <div className="admin-card">
        <h2>Ajouter une réalisation</h2>
        <form onSubmit={handleAdd} style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            <input
              type="text"
              placeholder="Titre de la réalisation"
              value={form.titre}
              onChange={(e) => setForm({ ...form, titre: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
            <select
              value={form.categorie}
              onChange={(e) => setForm({ ...form, categorie: e.target.value })}
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            >
              <option value="Brushing">Brushing</option>
              <option value="Tresses">Tresses</option>
              <option value="Ponytail">Ponytail</option>
              <option value="Coupe">Coupe</option>
              <option value="Maquillage">Maquillage</option>
            </select>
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
              <span>Choisir une photo (PC / Téléphone)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>
            <input
              type="text"
              placeholder="Ou coller l'URL de l'image"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
            />
          </div>
          {error && (
            <p style={{ color: 'var(--error)', fontSize: '13px' }}>{error}</p>
          )}
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ padding: '10px', border: '1px solid var(--outline-variant)' }}
          />
          <div>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Ajouter à la galerie
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid var(--outline-variant)',
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <img
                src={item.image}
                alt={item.titre}
                style={{ width: '100%', height: '180px', objectFit: 'cover' }}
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
                <div>
                  <small style={{ color: 'var(--accent-dark)', fontWeight: 600 }}>
                    {item.categorie}
                  </small>
                  <p style={{ fontWeight: 600, fontSize: '14px' }}>{item.titre}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Supprimer ${item.titre}`}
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
