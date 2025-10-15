# 🛒 Application E-commerce - Tests Unitaires et Fonctionnels

[![CI](https://github.com/Santoudllo/Tp_github/workflows/CI%20-%20Tests%20Unitaires%20et%20Fonctionnels/badge.svg)](https://github.com/Santoudllo/Tp_github/actions)
[![Simple CI](https://github.com/Santoudllo/Tp_github/workflows/Simple%20CI/badge.svg)](https://github.com/Santoudllo/Tp_github/actions)

## 📋 Description

Application d'e-commerce avec un système de panier et de paiement virtuel, accompagnée d'une suite complète de tests unitaires et fonctionnels en Node.js.

## 🎯 Objectifs pédagogiques

- Comprendre la différence entre test unitaire, test d'intégration et test fonctionnel
- Savoir écrire et exécuter des tests en Node.js sans framework externe
- Apprendre à valider automatiquement le bon fonctionnement d'un programme
- Configurer l'intégration continue (CI) avec GitHub Actions

## 🚀 Utilisation rapide

### Tests locaux
```bash
# Exécuter tous les tests
npm run test:custom

# Voir l'exemple d'utilisation
npm run example

# Vérifier la syntaxe
npm run lint

# Pipeline CI complet
npm run ci
```

### Tests avec Jest
```bash
npm test
```

## 📁 Structure du projet

```
├── src/
│   └── ecommerce.js          # Application e-commerce
├── tests/
│   └── commerce.test.js      # Tests Jest
├── .github/
│   └── workflows/
│       ├── ci.yml            # Workflow CI complet
│       └── simple-ci.yml     # Workflow CI simplifié
├── testEcommerce.js          # Suite de tests personnalisés
├── example.js                # Exemple d'utilisation
├── jest.config.js            # Configuration Jest
└── package.json              # Scripts et dépendances
```

## 🧪 Tests implémentés

### Tests unitaires
- ✅ `testAdd()` - Ajout d'articles au panier
- ✅ `testRemove()` - Suppression d'articles du panier
- ✅ `testTransactionAllowed()` - Validation des transactions

### Tests fonctionnels
- ✅ `testAddRemove()` - Test factorisé combinant ajout/suppression
- ✅ `testPayBasket()` - Processus complet de paiement

### Orchestration
- ✅ `testAppEcommerce()` - Fonction principale exécutant tous les tests

## 🔧 Fonctionnalités

- **Gestion du panier** : Ajout/suppression d'articles
- **Système de paiement** : Validation et traitement des transactions
- **Porte-monnaie virtuel** : Gestion du solde utilisateur
- **Tests automatisés** : Validation continue du bon fonctionnement

## 📚 Documentation

- [Guide des tests](README_TP.md) - Documentation complète des tests
- [Configuration CI/CD](README_CI.md) - Guide d'intégration continue

## 🛠️ Technologies utilisées

- **Node.js** - Runtime JavaScript
- **Jest** - Framework de tests
- **GitHub Actions** - Intégration continue
- **JavaScript ES6+** - Langage de programmation

## 📊 Statut du projet

- ✅ Tests unitaires : 100% passants
- ✅ Tests fonctionnels : 100% passants
- ✅ Intégration continue : Configurée
- ✅ Documentation : Complète

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Poussez vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence ISC - voir le fichier [LICENSE](LICENSE) pour plus de détails.