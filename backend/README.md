# API Blog - INF222

Une API REST backend pour gérer un blog simple avec Node.js, Express et MySQL.

## Installation

### Prérequis
- Node.js
- MySQL

### Étapes

1. Cloner le projet
git clone <lien-github>
cd taf1-inf222

2. Installer les dépendances
npm install

3. Configurer la base de données
Créez un fichier .env à la racine :
DB_HOST=localhost
DB_USER=bloguser
DB_PASSWORD=Blog@2026#Secure
DB_NAME=blog_db
PORT=3000

4. Lancer le serveur
node backend/server.js

## Endpoints

### Créer un article
POST /api/articles
Body JSON :
{
  "titre": "Mon article",
  "contenu": "Contenu de l'article",
  "auteur": "Nom auteur",
  "date_article": "2026-03-24",
  "categorie": "Technologie",
  "tags": "node, express"
}

### Récupérer tous les articles
GET /api/articles

### Récupérer un article par ID
GET /api/articles/:id

### Modifier un article
PUT /api/articles/:id
Body JSON :
{
  "titre": "Titre modifié",
  "contenu": "Nouveau contenu",
  "categorie": "Dev",
  "tags": "node, api"
}

### Supprimer un article
DELETE /api/articles/:id

### Rechercher un article
GET /api/articles/search?query=texte

## Codes HTTP utilisés
- 200 : Succès
- 201 : Création réussie
- 400 : Requête mal formée
- 404 : Article non trouvé
- 500 : Erreur serveur

## Technologies utilisées
- Node.js
- Express.js
- MySQL
- mysql2
- dotenv