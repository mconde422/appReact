## 🏪 Application de Gestion de Produits — Documentation complète

### Objectif
Gérer un inventaire de produits: création/édition/suppression, recherche/filtre/tri, pagination et statistiques, avec persistance locale et données d’exemple.

### Architecture et flux
- `src/App.jsx` rend `ProductManager`.
- `src/components/ProductManager.jsx` orchestre l’état global (produits, recherche, filtres, tri, pagination, formulaire, erreurs/chargement), calcule les dérivés (`processedProducts`, `currentProducts`, `stats`, `categories`), et connecte tous les sous-composants.
- `src/components/*` décomposent l’UI: formulaire (`ProductForm`), liste (`ProductList` + `ProductCard`), recherche/tri/filtre (`ProductSearch`), pagination (`Pagination`), stats (`ProductStats`).
- `src/data/sampleProducts.js` fournit des utilitaires de chargement/réinitialisation et un jeu d’exemples persistant dans `localStorage`.

Flux: au montage, `ProductManager` charge des produits depuis `localStorage` ou initialise avec des exemples. Les interactions (ajout, édition, suppression, recherche, filtre, tri, pagination) mettent à jour l’état local et les valeurs dérivées; un `useEffect` sauvegarde les produits. Les sous-composants sont pleinement contrôlés par `ProductManager`.

### Détails par fichier

#### `src/App.jsx`
- Rôle minimal: encapsuler `ProductManager`.

#### `src/components/ProductManager.jsx`
- États: `products`, `searchTerm`, `categoryFilter`, `sortBy`, `sortOrder`, `currentPage`, `productsPerPage`, `editingProduct`, `showForm`, `loading`, `error`.
- Effets:
  - Chargement initial via `loadSampleProducts()` et gestion d’erreur.
  - Sauvegarde continue des `products` vers `localStorage`.
- Sélecteurs/mémos:
  - `processedProducts`: filtre par `searchTerm` (nom/description) et `categoryFilter`, puis tri multi-type (numérique/chaîne).
  - `currentProducts`: page courante par `currentPage` et `productsPerPage`.
  - `categories`: catégories uniques triées.
  - `stats`: total, valeur totale, stocks faibles, ruptures.
- Actions (mémorisées):
  - `handleAddProduct(productData)`: crée un produit avec `id` (timestamp) et timestamps, l’ajoute, ferme le formulaire, revient à la page 1.
  - `handleUpdateProduct(productId, updatedData)`: fusionne et met à jour `updatedAt`.
  - `handleDeleteProduct(productId)`: confirmation, suppression; ajuste la pagination si nécessaire.
  - `handleSearch(term)`, `handleCategoryFilter(category)`, `handleSort(field, order)`, `handlePageChange(page)`.
  - `handleShowAddForm()`, `handleEditProduct(product)`, `handleCloseForm()`.
  - `handleResetToSample()`: confirmation, réinitialisation via `resetToSampleProducts()` et remise à zéro des filtres/tri/page.
- Pourquoi ce design: un composant conteneur unique simplifie la source de vérité et évite une gestion d’état distribuée complexe.

#### `src/components/ProductForm.jsx`
- Props: `product` (facultatif, pour édition), `onSubmit`, `onCancel`, `categories`.
- États: `formData` (tous champs), `errors`, `isSubmitting`.
- Effets: si `product` change, hydrate `formData`.
- Fonctions:
  - `validateForm()`: règles sur nom, description, catégorie, prix positif, stock entier ≥ 0, SKU ≥ 3 si présent, poids positif si présent, URL valide si fournie.
  - `handleChange(e)`: met à jour `formData` et efface l’erreur du champ édité.
  - `handleSubmit(e)`: empêche défaut, valide, normalise types (float/int), envoie soit `onSubmit(product.id, productData)` soit `onSubmit(productData)`.
  - `handleCancel()`: délègue à `onCancel`.
  - `handleKeyPress(e)`: améliore la navigation au clavier (Enter saute au champ suivant, sauf textarea).
- Rendu: sections thématiques (base, prix/stock, techniques), messages d’erreur par champ, états d’envoi.

#### `src/components/ProductList.jsx`
- Props: `products`, `onEdit`, `onDelete`, `currentPage`, `totalPages`, `onPageChange`, `totalProducts`.
- Affiche un état vide avec message contextualisé; sinon grille de `ProductCard` et pagination quand `totalPages > 1`.

#### `src/components/ProductCard.jsx`
- Props: `product`, `onEdit`, `onDelete`.
- États: `showDetails`.
- Fonctions: `toggleDetails`, `handleEdit`, `handleDelete`, helpers `getStockStatus`, `formatPrice`, `formatDate`.
- Affichage: image (avec placeholder si erreur), infos de base, description tronquée, métadonnées (stock, SKU), détails optionnels (poids, dimensions, dates), actions modifier/supprimer.

#### `src/components/ProductSearch.jsx`
- Props: `searchTerm`, `onSearch`, `categoryFilter`, `onCategoryFilter`, `categories`, `sortBy`, `sortOrder`, `onSort`.
- Fonctions: `handleSearchChange`, `handleCategoryChange`, `handleSortChange(field)`; calcul d’icône/label de tri.
- Affichage: barre de recherche, sélecteur de catégorie, boutons de tri, tags de filtres actifs.

#### `src/components/Pagination.jsx`
- Props: `currentPage`, `totalPages`, `onPageChange`.
- Calcul: `pageNumbers` avec logique de fenêtre (premiers/derniers/… autour de la page courante).
- Actions: aller à première/dernière/précédente/suivante, clic sur numéro (ignore les séparateurs `...`).

#### `src/components/ProductStats.jsx`
- Props: `stats` (déjà calculées par le conteneur): `totalProducts`, `totalValue`, `lowStockProducts`, `outOfStockProducts`.
- Helpers: `formatCurrency`, `getStockAlertClass`.
- Affichage: cartes de statistiques, alertes, indicateurs (taux de dispo, valeur moyenne).

#### `src/data/sampleProducts.js`
- `sampleProducts`: 12 objets produits réalistes.
- `loadSampleProducts()`: charge `localStorage.products` si valide, sinon enregistre et retourne `sampleProducts`.
- `resetToSampleProducts()`: réécrit `sampleProducts` et les retourne.
- `getUniqueCategories()`: catégories uniques triées.
- `getSampleStats()`: statistiques sur l’échantillon.

### Relations clés
- `ProductManager` est la source de vérité; tous les sous-composants sont contrôlés par ses props et callbacks.
- Persistance automatique vers `localStorage` évite un backend.

### Points d’extension
- Introduire un backend (CRUD) et remplacer la persistance locale par des appels API.
- Ajouter import/export CSV, gestion d’utilisateurs/permissions, et tags multiples.
- Ajouter des tests unitaires pour les helpers (tri, filtres) et composants.

