# Mini Gestionnaire de Bibliothèque

Une application web pour gérer une mini bibliothèque avec authentification, gestion des livres, catégories et système d'emprunt.
Ce systeme est simple,minimaliste et realisé principalement pour montrer la maitrise des outils technologiques demandés par AFOR.

## But du Projet

Ce projet est un système de gestion de bibliothèque simplifié qui permet de :

- **Gérer les utilisateurs** : Inscription et connexion sécurisées avec JWT
- **Gérer les livres** : Ajouter, lister, voir les détails et supprimer des livres
- **Gérer les catégories** : Créer et lister les catégories de livres (Roman, Histoire, Science, BD...)
- **Gérer les emprunts** : Emprunter et retourner des livres de manière simple

## Technologies Utilisées

### Backend
- **Node.js** avec **Express**
- **Prisma** pour l'ORM et la gestion de la base de données
- **PostgreSQL** comme base de données
- **JWT** pour l'authentification
- **bcryptjs** pour le hachage des mots de passe

### Frontend
- **React** avec **Vite**
- **React Router** pour la navigation
- **Axios** pour les appels API

### Infrastructure
- **Docker** et **Docker Compose** pour la containerisation

## Structure du Projet


projet AFOR/
├── Backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── routes/
│   │   ├── auth.js
│   │   ├── books.js
│   │   └── categories.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   └── api/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Comment Lancer avec Docker

### Prérequis
- Docker et Docker Compose installés sur votre machine

### Étapes de Lancement

1. **Cloner ou télécharger le projet** 

2. **Créer le fichier `.env` pour le backend** (Il nous a été demandé d'avoir une structure avec un fichier .env mais Docker definit déjà les variables d'environnement ce qui le rend optimal et permet de se passer de creer un fichier .env)
   ```bash
   cd Backend
   cp .env.example .env
   ```

3. **Lancer tous les services avec Docker Compose**
   ```bash
   docker-compose up --build
   ```

   Cette commande va :
   - Créer et démarrer le conteneur PostgreSQL
   - Créer et démarrer le conteneur Backend
   - Créer et démarrer le conteneur Frontend
   - Exécuter les migrations Prisma automatiquement

4. **Accéder à l'application**
   - Frontend : http://localhost:3000
   - Backend API : http://localhost:3001
   - PostgreSQL : localhost:5432

### Commandes Utiles

**Arrêter les services :**
```bash
docker-compose down
```

**Arrêter et supprimer les données :**
```bash
docker-compose down -v
```

**Voir les logs :**
```bash
docker-compose logs -f
```

**Redémarrer un service spécifique :**
```bash
docker-compose restart backend
```

## API Endpoints

### Authentification
- `POST /auth/register` - Inscription d'un utilisateur
- `POST /auth/login` - Connexion d'un utilisateur

### Catégories
- `GET /categories` - Lister toutes les catégories
- `POST /categories` - Créer une catégorie (authentifié)

### Livres
- `GET /books` - Lister tous les livres
- `GET /books/:id` - Obtenir les détails d'un livre
- `POST /books` - Ajouter un livre (authentifié)
- `DELETE /books/:id` - Supprimer un livre (authentifié)
- `POST /books/:id/borrow` - Emprunter un livre (authentifié)
- `POST /books/:id/return` - Retourner un livre (authentifié)

## Structure de la Base de Données

### User
- `id` (Int, auto-increment)
- `email` (String, unique)
- `password` (String, hashé)
- `createdAt`, `updatedAt`

### Category
- `id` (Int, auto-increment)
- `name` (String, unique)
- `createdAt`

### Book
- `id` (Int, auto-increment)
- `title` (String)
- `author` (String)
- `categoryId` (Int, foreign key)
- `isBorrowed` (Boolean, default: false)
- `borrowedBy` (Int?, foreign key vers User)
- `createdAt`, `updatedAt`

## Pages Frontend

1. **Page de Connexion** (`/login`)
   - Email et mot de passe
   - Stockage du token JWT dans localStorage

2. **Page d'Inscription** (`/register`)
   - Email et mot de passe

3. **Page Liste des Livres** (`/books`)
   - Affichage de tous les livres
   - Indication "Disponible" ou "Déjà emprunté"
   - Boutons "Emprunter" / "Retourner"
   - Bouton "Supprimer"

4. **Page Ajouter un Livre** (`/books/add`)
   - Formulaire : titre, auteur, catégorie

5. **Page Catégories** (`/categories`)
   - Liste des catégories
   - Formulaire pour ajouter une catégorie

## Sécurité

- Les mots de passe sont hashés avec bcryptjs
- Authentification JWT pour protéger les routes sensibles
- Validation des données côté serveur
- Vérification que seul l'emprunteur peut retourner un livre

## Notes

- Le token JWT est stocké dans le localStorage du navigateur
- Les migrations Prisma sont exécutées automatiquement au démarrage du backend
- La base de données PostgreSQL persiste grâce à un volume Docker

## Dépannage

**Le backend ne démarre pas :**
- Vérifiez que PostgreSQL est bien démarré et accessible
- Vérifiez les variables d'environnement dans `docker-compose.yml`

**Le frontend ne peut pas se connecter au backend :**
- Vérifiez que `VITE_API_URL` dans `docker-compose.yml` pointe vers le bon endpoint
- Vérifiez que le backend est bien démarré sur le port 3001

**Erreurs de migration Prisma :**
- Supprimez les données et relancez : `docker-compose down -v && docker-compose up --build`

## Auteur

Moussa Ali

