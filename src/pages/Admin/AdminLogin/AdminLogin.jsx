import { useState } from 'react';
import { Lock, AlertCircle } from 'lucide-react';
import { loginAdmin } from '../../../services/authService';
import './AdminLogin.css';

export default function AdminLogin({ onSuccess }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Veuillez saisir votre email ou téléphone et votre mot de passe.');
      return;
    }

    const result = loginAdmin(identifier, password);
    if (result.ok) {
      setError('');
      onSuccess();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <img src="/logo/logo-dm-beauty.png" alt="DM Beauty" />
          <span className="section-eyebrow section-eyebrow--gold">Espace Privé</span>
          <h1>Connexion Administration</h1>
          <p>Accédez à la gestion des prestations, de la galerie et des réservations.</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form" noValidate>
          <div className="admin-login-field">
            <label htmlFor="admin-identifier">Email ou Numéro de téléphone</label>
            <input
              id="admin-identifier"
              type="text"
              placeholder="admin@dmbeauty.sn ou +221763176776"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">Mot de passe</label>
            <input
              id="admin-password"
              type="password"
              placeholder="Votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="admin-login-error" role="alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-secondary admin-login-submit">
            <Lock size={16} />
            Se connecter
          </button>
        </form>

        <p className="admin-login-note">
          Mode interface locale : connectez un backend dans <code>src/services/api.js</code> pour
          une authentification serveur sécurisée.
        </p>
      </div>
    </div>
  );
}
