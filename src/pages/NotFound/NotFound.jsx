import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="container notfound-content">
        <span className="section-eyebrow">Erreur 404</span>
        <h1>Page introuvable</h1>
        <p>
          La page que vous recherchez n’existe pas ou a été déplacée.
        </p>
        <Link to="/" className="btn btn-primary">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
