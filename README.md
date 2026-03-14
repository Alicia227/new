# 🗺️ SIG Formation - Plateforme d'Apprentissage QGIS

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VOTRE-USERNAME/sig-formation)

Plateforme complète de formation aux Systèmes d'Information Géographique (SIG) avec QGIS, comprenant 20 modules de formation détaillés.

![SIG Formation](https://via.placeholder.com/1200x600/0d9488/ffffff?text=SIG+Formation+QGIS)

---

## 🚀 Déploiement Rapide

### Option 1: Déployer sur Vercel (Recommandé)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VOTRE-USERNAME/sig-formation)

1. Cliquez sur le bouton ci-dessus
2. Connectez-vous à Vercel avec GitHub
3. Confirmez le déploiement
4. Votre site sera en ligne en quelques minutes!

### Option 2: Manuellement

```bash
# 1. Cloner le repository
git clone https://github.com/VOTRE-USERNAME/sig-formation.git
cd sig-formation

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env

# 4. Initialiser la base de données
npx prisma generate
npm run build

# 5. Déployer sur Vercel
npx vercel
```

---

## 📋 Installation Locale

### Prérequis
- Node.js 18+
- npm ou bun

### Étapes

```bash
# Cloner le projet
git clone https://github.com/VOTRE-USERNAME/sig-formation.git
cd sig-formation

# Installer les dépendances
npm install

# Configurer la base de données
cp .env.example .env
npx prisma generate

# Initialiser les données (80 codes + admin)
npm run db:init

# Démarrer le serveur
npm run dev

# Ouvrir http://localhost:3000
```

---

## 🔐 Accès Administrateur

| Champ | Valeur |
|-------|--------|
| **Code** | `ADMIN-SIG-2024-MASTER` |
| **Nom** | ADF |
| **Prénom** | Géraud |

---

## 📚 80 Codes de Formation

```
QG-7XK92-LM4PZ-AB81    QG-4TQ38-KD9XA-PM72    QG-9AZ71-RX4LM-JP60    QG-2MP84-LQ7ZN-TX19
QG-8DL53-ZQ6AT-RP40    QG-6VR21-JX9KP-ZA73    QG-5BX74-NL2QD-KM81    QG-1QT39-ZP8AR-MX52
QG-3LM60-XK4QA-ZT92    QG-0RP81-LD7XA-JM36    QG-5TA91-ZX3KL-RM84    QG-8JX47-KQ2PA-TL93
QG-6MN02-LA8ZX-RQ71    QG-9KL54-XM7PD-JT83    QG-3QA27-ZL6TX-KM90    QG-2XZ71-TR8LM-PA45
QG-7PL84-KA9ZX-MQ62    QG-4AR29-ZX6LP-TK17    QG-1ZM56-KT9XA-RL88    QG-8KQ71-XL2MP-ZA36
QG-6PT48-ZA1LM-KQ79    QG-0ZX63-MT9PL-RA52    QG-3XA92-LK4QZ-PT18    QG-7LM34-ZA9KX-RP65
QG-9KT51-XA8PL-MQ77    QG-5RM20-ZQ1XA-LT84    QG-8PL46-XT9KM-ZA31    QG-1QA72-KX8LM-ZT53
QG-2LM81-ZX5QT-RP90    QG-4TX37-LA8MP-KQ11    QG-7RP26-KA9XT-LM63    QG-3ZL80-QT6XM-PA74
QG-5XA19-LM7KT-ZP62    QG-8LM42-KT1ZX-RA53    QG-6PT91-XA3LQ-ZM24    QG-1KM64-LA7ZX-QT82
QG-9TX33-ZP4LM-KA71    QG-2RL87-QX5MP-ZA90    QG-4XA11-LM8KT-ZP39    QG-7ZT25-KQ3XA-LM66
QG-5LM83-XP4KT-ZA17    QG-3XA50-KL7QT-RP91    QG-6PT71-ZX2LM-KA45    QG-9LM26-XA3KQ-ZT74
QG-1ZT55-QP8LM-KA63    QG-4KA80-LX7PT-ZM92    QG-2XA19-KL5QT-RP37    QG-7LM64-XA9KP-ZT51
QG-8PT42-ZA6LM-KQ10    QG-3KA75-XT1LM-ZP68    QG-5LM22-KQ8XA-ZT96    QG-6PT77-XM4LA-ZA31
QG-9KA54-ZT3LM-XP81    QG-1LM87-QA5ZT-KX24    QG-2ZT68-LA9XP-KM73    QG-4KA35-XM7ZT-LP60
QG-7LM12-KQ9XA-ZT18    QG-8ZT45-LA2KM-XP79    QG-3KA64-XM8ZT-LP40    QG-5ZT71-KA3LM-XP52
QG-6LM93-XT5KA-ZP77    QG-9ZT34-LM2XA-KQ90    QG-1KA56-XM8ZT-LP71    QG-2ZT18-KQ4XA-LM66
QG-4LM75-XP9KA-ZT80    QG-7ZT91-LA5KM-XP32    QG-8LM40-KQ3XA-ZT74    QG-3ZT52-LM7XA-KP86
QG-5KA19-XT8LM-ZP47    QG-6ZT66-LA2KM-XP55    QG-9LM21-KQ5XA-ZT33    QG-1ZT89-LM6XA-KP77
QG-2LM44-XP3KA-ZT91    QG-4ZT15-LA8KM-XP62    QG-7LM37-KQ1XA-ZT84    QG-8ZT58-LM9XA-KP22
QG-3LM70-XP6KA-ZT55    QG-5ZT41-LA4KM-XP99    QG-6LM82-KQ7XA-ZT13    QG-9ZT63-LM1XA-KP48
```

---

## 📖 Modules de Formation (20 modules)

| # | Module | Description |
|---|--------|-------------|
| 1 | Introduction à QGIS | Découverte de l'interface |
| 2 | Gestion des couches | Organisation des données |
| 3 | Données vectorielles | Points, lignes, polygones |
| 4 | Données raster | Images et grilles |
| 5 | Symbologie | Représentation visuelle |
| 6 | Étiquetage | Annotations et légendes |
| 7 | Sélections et requêtes | Filtrage des données |
| 8 | Géotraitement de base | Opérations spatiales |
| 9 | Georéférencement | Positionnement des données |
| 10 | Numérisation | Création de données |
| 11 | Tableaux et jointures | Gestion des attributs |
| 12 | Mise en page | Création de cartes |
| 13 | Analyse spatiale | Traitements avancés |
| 14 | Modèle numérique de terrain | Analyse 3D |
| 15 | Extensions et plugins | Fonctionnalités avancées |
| 16 | Base de données spatiales | PostGIS et Spatialite |
| 17 | Atlas et impression | Génération automatisée |
| 18 | Analyse réseau | Itinéraires et réseaux |
| 19 | Télédétection | Images satellites |
| 20 | Projet final | Application complète |

---

## 🎯 Fonctionnalités

### Pour les apprenants
- ✅ Inscription avec code de formation
- ✅ Navigation dans 20 modules de formation
- ✅ Progression sauvegardée localement
- ✅ Messagerie avec le formateur
- ✅ Fonction "Se souvenir de moi"
- ✅ Navigation par étapes avec boutons Précédent/Suivant

### Pour l'administrateur
- ✅ Gestion des utilisateurs
- ✅ Activation/désactivation des comptes
- ✅ Messagerie avec les apprenants
- ✅ Suivi des inscriptions

### Sécurité
- ✅ Protection contre la copie
- ✅ Blocage des captures d'écran
- ✅ Contenu protégé

---

## 📁 Structure du Projet

```
sig-formation/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Page principale
│   │   ├── layout.tsx        # Layout
│   │   ├── globals.css       # Styles globaux
│   │   └── api/              # API Routes
│   │       ├── admin/        # API Admin
│   │       ├── auth/         # API Authentification
│   │       ├── messages/     # API Messagerie
│   │       └── register/     # API Inscription
│   ├── components/ui/        # Composants UI (shadcn)
│   ├── data/
│   │   └── modules.ts        # Contenu des 20 modules
│   ├── hooks/                # Hooks React
│   └── lib/
│       └── db.ts             # Configuration Prisma
├── prisma/
│   └── schema.prisma         # Schéma base de données
├── public/                   # Images et assets
├── scripts/
│   ├── reset-db.ts           # Script de réinitialisation
│   └── init-codes.ts         # Script d'initialisation
├── db/
│   └── custom.db             # Base de données SQLite
├── .env.example              # Variables d'environnement
├── package.json              # Dépendances
└── README.md                 # Documentation
```

---

## 🛠️ Technologies

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Database**: [SQLite](https://www.sqlite.org/) avec [Prisma ORM](https://www.prisma.io/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📞 Contact

- **Téléphone**: +229 44 25 54 27
- **Email**: geraudadf@gmail.com

---

## 💰 Tarif

**3 000 FCFA** - Accès complet aux 20 modules

---

## 📄 License

© 2024 SIG Formation - Tous droits réservés

---

## 🚀 Déploiement sur Vercel - Guide Pas à Pas

### Étape 1: Créer un repository GitHub

1. Allez sur [github.com](https://github.com)
2. Cliquez sur "New Repository"
3. Nommez-le `sig-formation`
4. Rendez-le public ou privé
5. Ne PAS initialiser avec README (on a déjà tout)

### Étape 2: Pousser le code

```bash
# Dans le dossier du projet
git init
git add .
git commit -m "Initial commit - SIG Formation QGIS"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/sig-formation.git
git push -u origin main
```

### Étape 3: Déployer sur Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Connectez-vous avec GitHub
3. Cliquez sur "New Project"
4. Sélectionnez le repository `sig-formation`
5. Cliquez sur "Deploy"
6. Attendez quelques minutes
7. Votre site est en ligne! 🎉

---

Made with ❤️ for GIS Education
