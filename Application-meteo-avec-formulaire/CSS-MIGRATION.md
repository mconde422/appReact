# Migration de Tailwind CSS vers CSS Personnalisé

## Vue d'ensemble

Ce projet a été migré de Tailwind CSS vers du CSS personnalisé pour résoudre les problèmes de fonctionnement et améliorer la maintenabilité.

## Changements effectués

### 1. Suppression des dépendances Tailwind
- Supprimé `tailwind.config.js`
- Supprimé `postcss.config.js`
- Supprimé les directives `@tailwind` du CSS

### 2. Création d'un système CSS personnalisé
- **Variables CSS** : Définition de couleurs, ombres, rayons et transitions
- **Classes utilitaires** : Reproduction des fonctionnalités Tailwind en CSS pur
- **Système de grille** : Layout responsive avec CSS Grid et Flexbox
- **Design system** : Composants réutilisables (boutons, cartes, formulaires)

### 3. Améliorations apportées
- **Responsive design** : Adaptation automatique sur tous les écrans
- **Accessibilité** : Focus states et transitions améliorés
- **Performance** : CSS plus léger et optimisé
- **Maintenabilité** : Code CSS structuré et documenté

## Structure CSS

### Variables CSS
```css
:root {
  --primary-color: #3b82f6;
  --primary-hover: #2563eb;
  --bg-gradient-light: linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --radius: 12px;
  --transition: all 0.2s ease-in-out;
}
```

### Classes utilitaires
- `.btn-primary` : Bouton principal avec hover effects
- `.btn-secondary` : Bouton secondaire
- `.card` : Conteneur avec ombre et bordure
- `.input-field` : Champ de formulaire stylisé
- `.weather-icon` : Icône météo responsive
- `.temperature-display` : Affichage de température

### Layout responsive
- **Desktop** : Grille 2 colonnes pour formulaire et affichage
- **Tablet** : Adaptation des tailles et espacements
- **Mobile** : Grille 1 colonne, boutons pleine largeur

## Breakpoints CSS

```css
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 640px) { /* Mobile large */ }
@media (max-width: 480px) { /* Mobile small */ }
```

## Avantages de cette approche

1. **Contrôle total** : Personnalisation complète du design
2. **Performance** : CSS plus léger sans framework
3. **Maintenabilité** : Code CSS structuré et lisible
4. **Responsive** : Adaptation automatique sur tous les écrans
5. **Accessibilité** : Focus states et transitions améliorés

## Utilisation

Le CSS est maintenant entièrement personnalisé et ne dépend plus d'aucun framework externe. Toutes les classes utilisées dans les composants React sont définies dans `src/index.css`.

## Développement futur

Pour ajouter de nouveaux styles :
1. Définir les variables CSS dans `:root` si nécessaire
2. Créer les classes CSS personnalisées
3. Utiliser les classes dans les composants React
4. Tester la responsivité sur différents écrans
