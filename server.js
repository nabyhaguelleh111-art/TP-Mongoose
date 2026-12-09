// ============================================================
// TP MONGOOSE — Consignes 1 à 6 du professeur
// ------------------------------------------------------------
// 1. Installer et configurer Mongoose        -> package.json + .env
// 2. Connecter le projet à MongoDB Atlas     -> mongoose.connect()
// 3. Créer le schéma et le modèle Person     -> models/Person.js
// 4. Toutes les opérations (CRUD)            -> étapes 3 à 12
// 5. Commentaires explicatifs                -> ce fichier
// 6. Tester chaque opération                 -> exécution + logs
//
// REMARQUE SUR LES VERSIONS
// Le sujet est écrit pour une ancienne version de Mongoose.
// Le projet utilise Mongoose 9 / driver MongoDB 7, qui ne
// supportent plus :
//   - les callbacks (doc.save(cb), Model.find(..., cb)...)
//     -> on utilise async/await ;
//   - les options useNewUrlParser / useUnifiedTopology
//     -> elles provoquent une MongoParseError ;
//   - Model.remove() et findByIdAndRemove()
//     -> supprimés en Mongoose 8, remplacés par deleteMany()
//        et findByIdAndDelete().
// Chaque étape indique la syntaxe du TP et son équivalent moderne.
// ============================================================

// ---------- CONSIGNE 1 & 2 : configuration et connexion ----------
const mongoose = require("mongoose");
require("dotenv").config(); // charge les variables du fichier .env

const Person = require("./models/Person");

// URI MongoDB Atlas stockée dans le fichier privé .env (MONGO_URI)
const mongoURI = process.env.MONGO_URI;

// ---------- Données utilisées par les différentes étapes ----------
// Tableau passé à Model.create() (Étape 4)
const arrayOfPeople = [
    { name: "Mary", age: 28, favoriteFoods: ["pizza", "burritos"] },
    { name: "John", age: 35, favoriteFoods: ["pasta"] },
    { name: "Jane", age: 24, favoriteFoods: ["burritos", "sushi"] },
    { name: "Paul", age: 41, favoriteFoods: ["burritos", "falafel"] },
    { name: "Mary", age: 30, favoriteFoods: ["salad"] }
];

const food = "burritos"; // clé de recherche de findOne() (Étape 6)
const personName = "Mary"; // clé de recherche de findOneAndUpdate() (Étape 9)

// _id utilisé par findById() et findByIdAndDelete() (Étapes 7 et 10).
// Il sera rempli avec l'_id du document créé à l'Étape 3.
let personId;

// ============================================================
// CONSIGNE 4 : programme principal, dans l'ordre du TP
// ============================================================
async function main() {
    // ---------- Étape 3 : créer et sauvegarder un document ----------
    // TP : const personne = new Person({...}); personne.save(cb)
    // Moderne : save() renvoie une promesse que l'on attend.
    const personne = new Person({
        name: "Nabiha",
        age: 22,
        favoriteFoods: ["couscous", "tacos"]
    });
    const savedPerson = await personne.save();
    personId = savedPerson._id; // réutilisé dans les étapes suivantes

    console.log("\n--- 3. Document créé et sauvegardé ---");
    console.log(savedPerson);

    // ---------- Étape 4 : créer plusieurs documents ----------
    // TP : Person.create(arrayOfPeople, cb)
    const createdPeople = await Person.create(arrayOfPeople);

    console.log("\n--- 4. Model.create() ---");
    console.log(createdPeople.length, "documents insérés");

    // ---------- Étape 5 : Model.find() ----------
    // Retourne un tableau de toutes les personnes nommées "Mary"
    const peopleNamedMary = await Person.find({ name: personName });

    console.log(`\n--- 5. Personnes nommées ${personName} ---`);
    console.log(peopleNamedMary);

    // ---------- Étape 6 : Model.findOne() ----------
    // Retourne UNE seule personne qui a "burritos" dans ses favoris
    const oneFoodLover = await Person.findOne({ favoriteFoods: food });

    console.log(`\n--- 6. Une personne qui aime ${food} ---`);
    console.log(oneFoodLover);

    // ---------- Étape 7 : Model.findById() ----------
    // Retourne la personne correspondant à l'_id donné
    const personById = await Person.findById(personId);

    console.log("\n--- 7. Personne trouvée par _id ---");
    console.log(personById);

    // ---------- Étape 8 : Rechercher, modifier, sauvegarder ----------
    // 1) on cherche la personne par son _id
    const personToEdit = await Person.findById(personId);
    // 2) on ajoute "hamburger" à ses aliments préférés
    personToEdit.favoriteFoods.push("hamburger");
    // NOTE du TP : si favoriteFoods était de type Mixte, il faudrait
    //   personToEdit.markModified("favoriteFoods");
    // Ici le schéma déclare [String], donc ce n'est pas nécessaire.
    // 3) on sauvegarde
    const editedPerson = await personToEdit.save();

    console.log('\n--- 8. "hamburger" ajouté ---');
    console.log(editedPerson.favoriteFoods);

    // ---------- Étape 9 : Model.findOneAndUpdate() ----------
    // Trouve une personne par son nom et met son âge à 20.
    // { new: true } est OBLIGATOIRE pour récupérer le document modifié.
    // (Mongoose 9 affiche un simple avertissement de dépréciation ;
    //  l'équivalent moderne serait { returnDocument: "after" }.)
    const updatedPerson = await Person.findOneAndUpdate(
        { name: personName },
        { age: 20 },
        { new: true, runValidators: true }
    );

    console.log(`\n--- 9. ${personName} a maintenant 20 ans ---`);
    console.log(updatedPerson);

    // ---------- Étape 10 : supprimer UN document ----------
    // TP : Model.findByIdAndRemove(personId, cb)
    // Moderne : findByIdAndRemove() n'existe plus -> findByIdAndDelete()
    const removedPerson = await Person.findByIdAndDelete(personId);

    console.log("\n--- 10. Document supprimé par _id ---");
    console.log(removedPerson);

    // ---------- Étape 11 : supprimer PLUSIEURS documents ----------
    // TP : Model.remove({ name: "Mary" }, cb)
    // Moderne : remove() n'existe plus -> deleteMany()
    // deleteMany renvoie un objet { acknowledged, deletedCount }.
    const removeResult = await Person.deleteMany({ name: "Mary" });

    console.log('\n--- 11. Personnes nommées "Mary" supprimées ---');
    console.log(removeResult);

    // ---------- Étape 12 : requêtes de recherche chaînées ----------
    // Personnes qui aiment les burritos :
    //   .sort()   -> tri par nom croissant
    //   .limit()  -> 2 résultats maximum
    //   .select() -> masque le champ age
    //   .exec()   -> exécute la requête
    const burritoLovers = await Person.find({ favoriteFoods: food })
        .sort({ name: 1 })
        .limit(2)
        .select("-age")
        .exec();

    console.log("\n--- 12. Amateurs de burritos (triés, limités, sans âge) ---");
    console.log(burritoLovers);
}

// ---------- CONSIGNE 2 & 6 : connexion puis exécution ----------
mongoose
    .connect(mongoURI)
    .then(async () => {
        console.log("Connexion à MongoDB Atlas réussie !");

        try {
            await main();
            console.log("\nToutes les opérations sont terminées.");
        } catch (error) {
            // On affiche l'erreur pour pouvoir la corriger (consigne 6)
            console.error("\nErreur pendant les opérations :", error);
            process.exitCode = 1;
        } finally {
            // On ferme proprement la connexion pour que Node s'arrête.
            await mongoose.disconnect();
        }
    })
    .catch((error) => {
        console.error("Erreur de connexion :", error);
        process.exit(1);
    });
