# 📊 Analyse des Ventes - Boutique Locale

Application web de tableau de bord pour l'analyse des ventes d'une boutique locale vendant des produits informatiques et de bureau.

## 🚀 Fonctionnalités

- **Chiffre d'affaires total** : Vue d'ensemble des revenus
- **Ventes par produit** : Analyse des produits les plus vendus
- **Ventes par employé** : Performance de chaque vendeur
- **Tendances mensuelles** : Évolution des ventes au fil du temps
- **Interface moderne** : Design responsive avec graphiques interactifs

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- MySQL/MariaDB (10.4.32 ou supérieur)
- phpMyAdmin (pour gérer la base de données)

## 🛠️ Installation

### 1. Cloner le dépôt

```bash
git clone <repo>
cd maryem
```

### 2. Installer les dépendances

**Backend**
```bash
cd backend
npm install
```

**Frontend**
```bash
cd ../frontend
npm install
```

### 3. Configurer la base de données

1. Ouvrez phpMyAdmin (MariaDB 10.4.32)
2. Créez une base de données `marous`
3. Importez le script `backend/database.sql`

### 4. Configurer les variables d'environnement

Dans `backend/.env` :

```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=marous
PORT=3000
```

### 5. Démarrer l'application

#### Mode développement

Dans deux terminaux :

Backend :
```bash
cd backend
npm run dev
```

Frontend :
```bash
cd frontend
npm run dev
```

L'application est disponible sur **http://localhost:5173** (proxy vers http://localhost:3000).

#### Mode production

1. Construire le frontend :
```bash
cd frontend
npm run build
```

2. Démarrer le backend en production :
```bash
cd ../backend
set NODE_ENV=production && npm start   # Windows
# ou
NODE_ENV=production npm start          # macOS/Linux
```

Les fichiers de `frontend/dist` sont servis par Express sur **http://localhost:3000**.

## 📁 Structure du projet

```
maryem/
├── backend/
│   ├── config/
│   │   └── database.js        # Connexion MySQL/MariaDB
│   ├── database.sql           # Script SQL (exemple)
│   ├── package.json           # Dépendances Express
│   └── server.js              # API REST + serveur statique
├── frontend/
│   ├── package.json           # Dépendances React/Vite
│   ├── vite.config.js         # Configuration Vite + proxy API
│   ├── index.html             # Template Vite
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── services/api.js
│       └── components/
│           ├── Header.jsx
│           ├── StatsGrid.jsx
│           ├── TrendsChart.jsx
│           ├── ProductsChart.jsx
│           ├── EmployeesChart.jsx
│           ├── ProductsTable.jsx
│           └── EmployeesTable.jsx
└── README.md
```

## 🔌 API Endpoints

- `GET /api/stats` - Statistiques générales
- `GET /api/revenue/total` - Chiffre d'affaires total
- `GET /api/sales/by-product` - Ventes par produit
- `GET /api/sales/by-employee` - Ventes par employé
- `GET /api/sales/trends` - Tendances mensuelles

## 📊 Base de données

La base de données contient trois tables principales :

- **employes** : Informations sur les employés/vendeurs
- **produits** : Catalogue des produits
- **ventes** : Historique des ventes avec relations aux employés et produits

## 🎨 Technologies utilisées

- **Backend** : Node.js, Express.js
- **Base de données** : MySQL/MariaDB
- **Frontend** : React 18, Vite
- **Graphiques** : Chart.js, react-chartjs-2
- **Design** : CSS moderne avec gradients et animations

## 📝 Notes

- Les données d'exemple couvrent les 6 derniers mois (janvier à juin 2024)
- Le dashboard est entièrement responsive et fonctionne sur mobile, tablette et desktop
- Les graphiques sont interactifs et permettent de voir les détails au survol

## 🔧 Dépannage

**Erreur de connexion à la base de données** :
- Vérifiez que MySQL/MariaDB est démarré
- Vérifiez les identifiants dans le fichier `.env`
- Assurez-vous que la base de données `marous` existe

**Port déjà utilisé** :
- Changez le port dans le fichier `.env` ou dans `server.js`

## 📄 Licence

ISC

