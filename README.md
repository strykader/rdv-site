# 📅 Rdv-Site - Application de Prise de Rendez-vous

Un projet simple mais complet de prise de rendez-vous, construit avec Next.js, TypeScript, et Supabase.

## ✨ Fonctionnalités

-   📝 **Formulaire de réservation** complet avec validation.
-   🔒 **Panneau d'administration** pour la gestion CRUD (Create, Read, Update, Delete) des réservations.
-   🎨 **Interface moderne** avec support du mode sombre/clair.
-   🚀 **Optimisé pour la production** avec chargement dynamique et analyse de bundle.
-   ✅ **Qualité de code** assurée par des tests (Jest, Testing Library) et des hooks pre-commit (Husky).

## 🛠️ Stack Technique

-   **Framework**: [Next.js](https://nextjs.org/) 14 (App Router)
-   **Langage**: [TypeScript](https://www.typescriptlang.org/)
-   **Base de données**: [Supabase](https://supabase.io/) (PostgreSQL)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Gestion de thème**: [next-themes](https://github.com/pacocoursey/next-themes)
-   **Tests**: [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/)
-   **Qualité de code**: ESLint, Prettier, Husky, lint-staged

## 🚀 Démarrage Rapide

### 1. Pré-requis

-   Node.js (v18 ou supérieur)
-   npm / yarn / pnpm
-   Un projet Supabase créé.

### 2. Installation

Clonez le dépôt et installez les dépendances :

```bash
git clone https://github.com/your-username/rdv-site.git
cd rdv-site
npm install
```

### 3. Variables d'environnement

Créez un fichier `.env.local` à la racine du projet en vous basant sur `.env.example`. Vous aurez besoin de vos clés Supabase.

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### 4. Configuration de la base de données

Exécutez le script SQL fourni dans `database-setup.sql` dans l'éditeur SQL de votre dashboard Supabase pour créer la table `reservations` et ses politiques de sécurité.

### 5. Lancement du projet

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir l'application.

##  scripts disponibles

-   `npm run dev`: Lance le serveur de développement.
-   `npm run build`: Build l'application pour la production.
-   `npm run start`: Lance un serveur de production.
-   `npm run lint`: Lance ESLint pour vérifier les erreurs de code.
-   `npm run test`: Lance les tests unitaires et d'intégration.
-   `npm run analyze`: Lance un build avec analyseur de bundle pour visualiser la taille des paquets.

## 📁 Structure du Projet

```
rdv-site/
├── .husky/         # Hooks pre-commit
├── public/         # Fichiers statiques
├── src/
│   ├── app/        # Pages et layouts (App Router)
│   ├── components/ # Composants React réutilisables
│   ├── hooks/      # Hooks personnalisés
│   ├── lib/        # Configuration Supabase, services
│   ├── types/      # Définitions TypeScript
│   └── utils/      # Fonctions utilitaires
├── tests/          # Fichiers de test (Jest)
├── .env.local      # Variables d'environnement (à créer)
├── .env.example    # Exemple de variables d'environnement
├── next.config.mjs # Configuration de Next.js
└── ...
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.
