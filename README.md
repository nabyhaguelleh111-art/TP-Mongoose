# TP Mongoose — MongoDB Atlas

Projet du TP Mongoose : connexion à une base MongoDB Atlas, création du modèle `Person` et réalisation des opérations CRUD (création, recherche, modification, suppression).

## Aperçu

![Capture](capture-resultats.png)

## Prérequis

- Node.js
- Un cluster MongoDB Atlas
- Un fichier `.env` à la racine du projet :

```env
MONGO_URI="mongodb+srv://<utilisateur>:<mot_de_passe>@cluster.mongodb.net/"
```

> `.env` est ignoré par git : il n'est jamais publié.

## Installation

```bash
npm install
```

## Lancer

```bash
npm start
```

ou

```bash
node server.js
```

## Structure

| Fichier | Rôle |
|---|---|
| `models/Person.js` | Schéma et modèle `Person` |
| `server.js` | Connexion et opérations CRUD |
| `capture-resultats.png` | Capture du projet |

## Opérations réalisées

- Création et sauvegarde d'un document
- Création de plusieurs documents (`Model.create`)
- Recherche (`find`, `findOne`, `findById`)
- Modification (`find` + `save`, `findOneAndUpdate`)
- Suppression (`findByIdAndDelete`, `deleteMany`)
- Requêtes chaînées (`sort`, `limit`, `select`, `exec`)
