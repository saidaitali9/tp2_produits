const produits = [
    { id: 1, nom: "Clavier", categorie: "Accessoires", prix: 120, stock: 5 },
    { id: 2, nom: "Souris", categorie: "Accessoires", prix: 80, stock: 8 },
    { id: 3, nom: "Écran", categorie: "Informatique", prix: 900, stock: 0 },
    { id: 4, nom: "Casque", categorie: "Accessoires", prix: 240, stock: 3 }
];

console.log("=== Catalogue des produits ===");

console.table(produits);
// Filtrer les produits disponibles
const produitsDisponibles = produits.filter(produit => produit.stock > 0);

console.log("=== Produits disponibles ===");
console.table(produitsDisponibles);

console.log("Nombre de produits disponibles :", produitsDisponibles.length);
const valeurTotale = produits.reduce((total, produit) => {
    return total + (produit.prix * produit.stock);
}, 0);

console.log("___+ Valeur totale du stock+ ___");
console.log(valeurTotale + " MAD");
const moinsCher = produitsDisponibles.reduce((min, produit) => {
    return produit.prix < min.prix ? produit : min;
}, produitsDisponibles[0]);

console.log("\n____+ PRODUIT LE MOINS CHER +____");

if (moinsCher) {
    console.table([moinsCher]);
} else {
    console.log("Aucun produit disponible.");
}function afficherResumeProduits(produits) {
    const resume = produits.map(produit => ({
        Nom: produit.nom,
        Prix: produit.prix + " MAD",
        Stock: produit.stock + " unités"
    }));

    console.log("\n____+ RESUME DES PRODUITS +____");
    console.table(resume);
}

afficherResumeProduits(produits);