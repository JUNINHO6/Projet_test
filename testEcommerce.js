// Import des fonctions à tester
const { Basket, addToBasket, removeFromBasket, transactionAllowed, payBasket } = require('./src/ecommerce');

// Question 1 - Test unitaire : testAdd()
function testAdd() {
  console.log("Test 1: Ajout d'un produit au panier");
  
  // Créer un panier vide
  const basket = new Basket();
  
  // Ajouter un produit
  const item = { name: "Carte mère", price: 100 };
  addToBasket(basket, item);
  
  // Vérifier que le montant total est correct
  const result = basket.totalPrice === 100;
  console.log(`  - Panier total: ${basket.totalPrice}€ (attendu: 100€) - ${result ? 'OK' : 'ERREUR'}`);
  
  return result;
}

// Question 2 - Test unitaire : testRemove()
function testRemove() {
  console.log("Test 2: Suppression d'un produit du panier");
  
  // Créer un panier vide
  const basket = new Basket();
  
  // Ajouter un produit
  const item = { name: "Carte mère", price: 100 };
  addToBasket(basket, item);
  
  // Supprimer le produit
  removeFromBasket(basket, item);
  
  // Vérifier que le panier est vide et que le total est 0
  const result = basket.items.length === 0 && basket.totalPrice === 0;
  console.log(`  - Panier vide: ${basket.items.length === 0} (attendu: true) - ${basket.items.length === 0 ? 'OK' : 'ERREUR'}`);
  console.log(`  - Total: ${basket.totalPrice}€ (attendu: 0€) - ${basket.totalPrice === 0 ? 'OK' : 'ERREUR'}`);
  
  return result;
}

// Question 3 - Test factorisé : testAddRemove()
function testAddRemove() {
  console.log("Test 3: Test factorisé - Ajout puis suppression");
  
  // Créer un panier vide
  const basket = new Basket();
  const item = { name: "Carte mère", price: 100 };
  
  // Test d'ajout
  addToBasket(basket, item);
  const addResult = basket.totalPrice === 100;
  console.log(`  - Après ajout: ${basket.totalPrice}€ (attendu: 100€) - ${addResult ? 'OK' : 'ERREUR'}`);
  
  // Test de suppression
  removeFromBasket(basket, item);
  const removeResult = basket.items.length === 0 && basket.totalPrice === 0;
  console.log(`  - Après suppression: ${basket.totalPrice}€ (attendu: 0€) - ${removeResult ? 'OK' : 'ERREUR'}`);
  
  return addResult && removeResult;
}

// Question 4 - Test unitaire : testTransactionAllowed()
function testTransactionAllowed() {
  console.log("Test 4: Validation des transactions");
  
  // Créer un utilisateur avec un solde de 500€
  const user = { name: 'Perceval', balance: 500 };
  
  // Test transaction autorisée (400€)
  const allowedResult = transactionAllowed(user, 400);
  console.log(`  - Transaction 400€ autorisée: ${allowedResult} (attendu: true) - ${allowedResult ? 'OK' : 'ERREUR'}`);
  
  // Test transaction refusée (600€)
  const deniedResult = !transactionAllowed(user, 600);
  console.log(`  - Transaction 600€ refusée: ${!transactionAllowed(user, 600)} (attendu: true) - ${deniedResult ? 'OK' : 'ERREUR'}`);
  
  return allowedResult && deniedResult;
}

// Question 5 - Test fonctionnel : testPayBasket()
function testPayBasket() {
  console.log("Test 5: Test fonctionnel du paiement");
  
  // Créer un utilisateur avec un solde de 500€
  const user = { name: 'Perceval', balance: 500 };
  
  // Créer un panier avec un produit coûtant 300€
  const basket = new Basket();
  const item = { name: 'Carte graphique', price: 300 };
  addToBasket(basket, item);
  
  console.log(`  - Solde initial: ${user.balance}€`);
  console.log(`  - Prix du panier: ${basket.totalPrice}€`);
  
  // Premier paiement - doit réussir
  const initialBalance = user.balance;
  payBasket(user, basket);
  const firstPaymentSuccess = user.balance === 200; // 500 - 300 = 200
  console.log(`  - Premier paiement - Solde après: ${user.balance}€ (attendu: 200€) - ${firstPaymentSuccess ? 'OK' : 'ERREUR'}`);
  
  // Second paiement - doit échouer
  const balanceBeforeSecondPayment = user.balance;
  payBasket(user, basket);
  const secondPaymentFailure = user.balance === balanceBeforeSecondPayment; // Le solde ne doit pas changer
  console.log(`  - Second paiement - Solde après: ${user.balance}€ (attendu: ${balanceBeforeSecondPayment}€) - ${secondPaymentFailure ? 'OK' : 'ERREUR'}`);
  
  return firstPaymentSuccess && secondPaymentFailure;
}

// Question 6 - Fonction principale : testAppEcommerce()
function testAppEcommerce() {
  console.log("=== LANCEMENT DE TOUS LES TESTS ===\n");
  
  let success = testAdd();
  console.log("");
  
  success = success && testRemove();
  console.log("");
  
  success = success && testAddRemove();
  console.log("");
  
  success = success && testTransactionAllowed();
  console.log("");
  
  success = success && testPayBasket();
  console.log("");
  
  console.log("=== RÉSULTAT FINAL ===");
  if (success) {
    console.log("OK");
  } else {
    console.log("ERREUR");
  }
  
  return success;
}

// Exécution des tests si le fichier est appelé directement
if (require.main === module) {
  testAppEcommerce();
}

// Export des fonctions de test pour utilisation externe
module.exports = {
  testAdd,
  testRemove,
  testAddRemove,
  testTransactionAllowed,
  testPayBasket,
  testAppEcommerce
};
