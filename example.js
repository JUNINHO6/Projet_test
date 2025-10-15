// Exemple d'utilisation de l'application e-commerce
const { Basket, addToBasket, removeFromBasket, payBasket } = require('./src/ecommerce');

// Exemple d'utilisation
const currentBasket = new Basket();
const item1 = { name: 'Carte mère', price: 100 };
const item2 = { name: 'Carte graphique', price: 300 };
const user = { name: 'Perceval', balance: 500 };

console.log("=== EXEMPLE D'UTILISATION ===");
console.log("Utilisateur initial:", user);

addToBasket(currentBasket, item1);
console.log("Après ajout de la carte mère:", currentBasket);

addToBasket(currentBasket, item2);
console.log("Après ajout de la carte graphique:", currentBasket);

// Suppression d'un produit du panier
removeFromBasket(currentBasket, item1);
console.log("Après suppression de la carte mère:", currentBasket);

// Paiement du panier
console.log("\n=== PAIEMENT ===");
payBasket(user, currentBasket);
console.log("Utilisateur après paiement:", user); // Perceval n'a plus que 200 euros
