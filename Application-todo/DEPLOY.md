# 🚀 Guide de Déploiement - Application Todo

## 📋 **Prérequis**

- Node.js 16+ et npm 8+
- Compte sur une plateforme de déploiement (Vercel, Netlify, etc.)
- Aucune base de données externe requise (localStorage)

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
- Tous les composants et hooks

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
VITE_APP_TITLE="Gestionnaire de Tâches Avancé"
VITE_APP_VERSION="1.0.0"
VITE_APP_ENV="production"
VITE_MAX_TODOS_PER_PAGE="10"
VITE_ENABLE_LOCAL_STORAGE="true"
VITE_ENABLE_PERSISTENCE="true"
```

### **Optimisations de Build**
- **Code splitting** : React, composants todo et utilitaires séparés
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
- ✅ Ajout de nouvelles tâches
- ✅ Modification des tâches existantes
- ✅ Suppression de tâches
- ✅ Marquage comme terminées
- ✅ Filtrage par statut
- ✅ Recherche de tâches
- ✅ Persistance localStorage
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
2. **Tâches ne se sauvegardent pas** : Vérifier le localStorage
3. **Composants manquants** : Vérifier les imports
4. **Performance** : Optimiser les bundles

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
- Les tâches sont sauvegardées localement
- Pas de base de données externe requise
- Persistance automatique des données

### **Migration des Données**
- Export/Import via localStorage
- Sauvegarde des tâches utilisateur
- Restauration des données par défaut

---

**🎯 Votre application todo est maintenant prête pour le déploiement !**

Suivez ce guide pour déployer sur votre plateforme préférée.
