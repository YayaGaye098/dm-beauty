# DM Beauty — Site Web Officiel

Application web responsive pour **DM Beauty**, salon de coiffure et de beauté pour femmes, développée avec React et Vite à partir des maquettes Google Stitch.

## Technologies utilisées

- **React 19** & **Vite**
- **JavaScript (ES6+)**
- **React Router DOM** pour la navigation multi-pages
- **Lucide React** pour les icônes
- **CSS3** modulaire (variables CSS, Flexbox, CSS Grid, Media Queries)

## Installation

```bash
cd dm-beauty
npm install
```

## Commandes de démarrage

- **Développement** :
  ```bash
  npm run dev
  ```
- **Build de production** :
  ```bash
  npm run build
  ```
- **Prévisualisation du build** :
  ```bash
  npm run preview
  ```

## Structure des dossiers

```text
dm-beauty/
├── public/
│   ├── images/          # Ressources visuelles par page
│   └── logo/            # Logo officiel DM Beauty
├── src/
│   ├── components/      # Header, Footer, WhatsAppButton (JSX + CSS)
│   ├── config/          # Configuration centralisée du salon
│   ├── data/            # Données initiales (prestations, galerie, réservations)
│   ├── pages/           # Pages publiques & interface Admin (JSX + CSS)
│   ├── services/        # Couche de services (API & persistance locale)
│   ├── App.jsx          # Routage principal
│   ├── App.css          # Styles globaux d'application
│   ├── index.css        # Reset CSS & variables du design system
│   └── main.jsx         # Point d'entrée React
├── .env.example
└── package.json
```

## Configuration des coordonnées du salon

Les coordonnées, horaires et paramètres WhatsApp sont centralisés dans `src/config/salonConfig.js` et peuvent être surchargés via un fichier `.env` (voir `.env.example`) :

- `VITE_WHATSAPP_NUMBER` : Numéro WhatsApp au format international sans `+` (ex. `221763176776`).
- `VITE_WHATSAPP_DEFAULT_MESSAGE` : Message prérempli pour le bouton WhatsApp flottant.
- `VITE_API_BASE_URL` : URL de base d'un futur backend REST.
"# dm-beauty" 
