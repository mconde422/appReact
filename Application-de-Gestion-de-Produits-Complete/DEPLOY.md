# 🚀 Guide de Déploiement - Gestionnaire de Produits

## 📋 **Prérequis**

- Node.js 16+ et npm 8+
- Compte sur une plateforme de déploiement (Vercel, Netlify, etc.)
- Données de produits prêtes (incluses dans l'application)

## 🔧 **Préparation Locale**

### **1. Installation des Dépendances**
```bash
npm install
```

### **2. Test de Build**
```bash
# Build de production
npm run build:prod

# Prévisualisation du build
npm run preview
```

### **3. Vérification des Fichiers**
Le dossier `dist/` doit contenir :
- `index.html`
- `assets/` avec les fichiers JS/CSS optimisés
- Tous les composants et données

## 🌐 **Plateformes de Déploiement**

### **Vercel (Recommandé)**
```bash
# Installation de Vercel CLI
npm i -g vercel

# Déploiement
vercel --prod
```

**Configuration Vercel :**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### **Netlify**
```bash
# Build command
npm run build

# Publish directory
dist
```

**Configuration Netlify :**
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 16

### **GitHub Pages**
```bash
# Ajouter dans package.json
"homepage": "https://username.github.io/repo-name"

# Build et déploiement
npm run build
git add dist -f
git commit -m "Deploy to GitHub Pages"
git subtree push --prefix dist origin gh-pages
```

### **Firebase Hosting**
```bash
# Installation Firebase CLI
npm install -g firebase-tools

# Initialisation
firebase init hosting

# Build et déploiement
npm run build
firebase deploy
```

## ⚙️ **Configuration de Production**

### **Variables d'Environnement**
```bash
# env.production
VITE_APP_TITLE="Gestionnaire de Produits"
VITE_APP_VERSION="1.0.0"
VITE_APP_ENV="production"
VITE_MAX_PRODUCTS_PER_PAGE="10"
VITE_ENABLE_LOCAL_STORAGE="true"
```

### **Optimisations de Build**
- **Code splitting** : React, composants et utilitaires séparés
- **Minification** : Terser avec suppression des console.log
- **Source maps** : Désactivés en production
- **Chunks manuels** : Optimisation du chargement des composants

## 📱 **Configuration des Domaines**

### **Domaine Personnalisé**
1. Ajouter votre domaine dans la plateforme de déploiement
2. Configurer les enregistrements DNS
3. Attendre la propagation (24-48h)

### **HTTPS**
- Automatique sur Vercel/Netlify
- Configuration manuelle sur autres plateformes

## 🔍 **Tests Post-Déploiement**

### **Fonctionnalités à Vérifier**
- ✅ Affichage des 12 produits d'exemple
- ✅ Ajout de nouveaux produits
- ✅ Modification des produits existants
- ✅ Suppression de produits
- ✅ Recherche et filtrage
- ✅ Pagination
- ✅ Statistiques en temps réel
- ✅ Responsivité mobile
- ✅ Performance (Lighthouse)

### **Outils de Test**
```bash
# Test de performance
npm run analyze

# Test de build
npm run build:prod

# Test local de production
npm run deploy:preview
```

## 🚨 **Dépannage**

### **Erreurs Courantes**
1. **Build échoue** : Vérifier les dépendances et Node.js version
2. **Données ne s'affichent pas** : Vérifier le localStorage
3. **Composants manquants** : Vérifier les imports
4. **Performance** : Optimiser les images et bundles

### **Logs de Déploiement**
- Vérifier les logs de build
- Tester en local avec `npm run preview`
- Utiliser les outils de debug de la plateforme

## 📊 **Monitoring et Analytics**

### **Performance**
- Lighthouse CI
- Web Vitals
- Bundle analyzer

### **Erreurs**
- Console errors
- localStorage errors
- Component rendering issues

## 🔄 **Mise à Jour et Maintenance**

### **Déploiement Continu**
```bash
# Mise à jour automatique via Git
git push origin main

# Déploiement manuel
npm run build:prod
# Déployer le dossier dist/
```

### **Rollback**
- Utiliser les versions précédentes de la plateforme
- Garder des backups des builds stables

## 💾 **Gestion des Données**

### **LocalStorage**
- Les données sont sauvegardées localement
- Pas de base de données externe requise
- Données d'exemple incluses par défaut

### **Migration des Données**
- Export/Import via localStorage
- Sauvegarde des données utilisateur
- Restauration des données d'exemple

---

**🎯 Votre application de gestion de produits est maintenant prête pour le déploiement !**

Suivez ce guide pour déployer sur votre plateforme préférée.
