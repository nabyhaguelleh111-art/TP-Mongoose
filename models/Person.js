// ============================================================
// MODÈLE PERSON — Consigne 3 du professeur
// ------------------------------------------------------------
// Prototype demandé :
//   nom           : chaîne de caractères [obligatoire]
//   âge           : nombre
//   favoriteFoods : tableau de chaînes de caractères
//
// Les exemples du TP utilisent le champ "name" (et non "nom"),
// on conserve donc "name" pour rester conforme aux instructions.
// ============================================================

// Import de Mongoose (installé à la consigne 1)
const mongoose = require("mongoose");

// Schéma : décrit la structure des documents de la collection
const personSchema = new mongoose.Schema({
    // "name" est obligatoire ; trim() retire les espaces inutiles
    name: {
        type: String,
        required: true,
        trim: true
    },

    // "age" est un nombre optionnel, avec une validation simple (>= 0)
    age: {
        type: Number,
        min: 0
    },

    // Tableau de chaînes de caractères, vide par défaut
    favoriteFoods: {
        type: [String],
        default: []
    }
});

// Création du modèle "Person".
// Mongoose crée automatiquement la collection "people" (pluriel).
module.exports = mongoose.model("Person", personSchema);
