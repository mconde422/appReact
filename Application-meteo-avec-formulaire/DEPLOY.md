# 🚀 Guide de Déploiement - Application Météo

## 📋 **Prérequis**

- Node.js 16+ et npm 8+
- Compte sur une plateforme de déploiement (Vercel, Netlify, etc.)
- Clé API OpenWeatherMap active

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
- `vite.svg` (si présent)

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
# .env.production
VITE_APP_TITLE="Météo en Temps Réel"
VITE_APP_VERSION="1.0.0"
VITE_WEATHER_API_KEY="7a2459e25639005ab3efb822a40fca34"
VITE_APP_ENV="production"
```

### **Optimisations de Build**
- **Code splitting** : React et services météo séparés
- **Minification** : Terser avec suppression des console.log
- **Source maps** : Désactivés en production
- **Chunks manuels** : Optimisation du chargement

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
- ✅ Recherche météo par ville
- ✅ Géolocalisation
- ✅ Affichage des données
- ✅ Prévisions sur 5 jours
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
2. **API ne fonctionne pas** : Vérifier la clé API et les quotas
3. **Géolocalisation** : Tester sur HTTPS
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
- Sentry (optionnel)
- Console errors
- API response times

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

---

**🎯 Votre application météo est maintenant prête pour le déploiement !**

Suivez ce guide pour déployer sur votre plateforme préférée.
