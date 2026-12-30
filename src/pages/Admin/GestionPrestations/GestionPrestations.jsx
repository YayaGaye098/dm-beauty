import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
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
  });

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
    });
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
