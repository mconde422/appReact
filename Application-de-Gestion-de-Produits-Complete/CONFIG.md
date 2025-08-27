# ⚙️ Configuration et Personnalisation de l'Application

## 🎨 **Personnalisation du Design**

### **Variables CSS Personnalisables**

Toutes les couleurs, espacements et styles sont définis dans `src/index.css` :

```css
:root {
  /* Couleurs principales */
  --primary-color: #2563eb;      /* Couleur principale */
  --primary-hover: #1d4ed8;      /* Couleur au survol */
  --secondary-color: #64748b;     /* Couleur secondaire */
  --success-color: #10b981;       /* Couleur de succès */
  --warning-color: #f59e0b;       /* Couleur d'avertissement */
  --danger-color: #ef4444;        /* Couleur de danger */
  --info-color: #3b82f6;          /* Couleur d'information */
  
  /* Arrière-plans */
  --bg-primary: #ffffff;          /* Arrière-plan principal */
  --bg-secondary: #f8fafc;        /* Arrière-plan secondaire */
  --bg-tertiary: #f1f5f9;        /* Arrière-plan tertiaire */
  
  /* Textes */
  --text-primary: #1e293b;        /* Texte principal */
  --text-secondary: #64748b;      /* Texte secondaire */
  --text-muted: #94a3b8;          /* Texte atténué */
  
  /* Bordures et ombres */
  --border-color: #e2e8f0;        /* Couleur des bordures */
  --border-hover: #cbd5e1;        /* Bordure au survol */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  
  /* Rayons des bordures */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  
  /* Espacements */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
}
```

### **Thèmes Personnalisés**

#### **Thème Sombre**
```css
[data-theme="dark"] {
  --bg-primary: #1e293b;
  --bg-secondary: #0f172a;
  --bg-tertiary: #334155;
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  --border-color: #475569;
  --border-hover: #64748b;
}
```

#### **Thème Coloré**
```css
[data-theme="colorful"] {
  --primary-color: #8b5cf6;
  --success-color: #06b6d4;
  --warning-color: #f97316;
  --danger-color: #ec4899;
  --info-color: #10b981;
}
```

## 🔧 **Configuration des Composants**

### **ProductManager.jsx**

#### **Personnalisation des Actions**
```javascript
// Modifier le nombre de produits par page
const [productsPerPage] = useState(15); // Au lieu de 10

// Personnaliser les catégories par défaut
const [categoryFilter, setCategoryFilter] = useState('Électronique');

// Modifier l'ordre de tri par défaut
const [sortBy, setSortBy] = useState('price');
const [sortOrder, setSortOrder] = useState('desc');
```

#### **Ajouter des Fonctionnalités**
```javascript
// Export des données
const handleExportData = () => {
  const dataStr = JSON.stringify(products, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'products.json';
  link.click();
};

// Import des données
const handleImportData = (event) => {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const importedProducts = JSON.parse(e.target.result);
      setProducts(importedProducts);
    } catch (error) {
      setError('Format de fichier invalide');
    }
  };
  reader.readAsText(file);
};
```

### **ProductForm.jsx**

#### **Validation Personnalisée**
```javascript
// Ajouter des règles de validation personnalisées
const validateProduct = (data) => {
  const errors = {};
  
  // Validation personnalisée du prix
  if (data.price < 0.01) {
    errors.price = 'Le prix doit être supérieur à 0.01';
  }
  
  // Validation personnalisée du SKU
  if (!/^[A-Z0-9-]{3,20}$/.test(data.sku)) {
    errors.sku = 'Le SKU doit contenir 3-20 caractères (lettres, chiffres, tirets)';
  }
  
  return errors;
};
```

#### **Champs Personnalisés**
```javascript
// Ajouter des champs personnalisés
const [customFields, setCustomFields] = useState({
  warranty: '',
  supplier: '',
  location: '',
  tags: []
});

// Rendu des champs personnalisés
<div className="form-group">
  <label htmlFor="warranty">Garantie (mois)</label>
  <input
    type="number"
    id="warranty"
    value={customFields.warranty}
    onChange={(e) => setCustomFields(prev => ({
      ...prev,
      warranty: e.target.value
    }))}
    className="form-input"
  />
</div>
```

### **ProductSearch.jsx**

#### **Filtres Avancés**
```javascript
// Ajouter des filtres personnalisés
const [advancedFilters, setAdvancedFilters] = useState({
  priceRange: { min: 0, max: 10000 },
  stockStatus: 'all', // 'in-stock', 'low-stock', 'out-of-stock'
  dateRange: { start: null, end: null }
});

// Rendu des filtres avancés
<div className="advanced-filters">
  <div className="price-range">
    <label>Prix :</label>
    <input
      type="number"
      placeholder="Min"
      value={advancedFilters.priceRange.min}
      onChange={(e) => setAdvancedFilters(prev => ({
        ...prev,
        priceRange: { ...prev.priceRange, min: Number(e.target.value) }
      }))}
    />
    <span>-</span>
    <input
      type="number"
      placeholder="Max"
      value={advancedFilters.priceRange.max}
      onChange={(e) => setAdvancedFilters(prev => ({
        ...prev,
        priceRange: { ...prev.priceRange, max: Number(e.target.value) }
      }))}
    />
  </div>
</div>
```

## 📱 **Responsive Design Personnalisé**

### **Breakpoints Personnalisés**
```css
/* Breakpoints personnalisés */
@media (max-width: 1400px) {
  .manager-content {
    grid-template-columns: 350px 1fr;
  }
}

@media (max-width: 1100px) {
  .manager-content {
    grid-template-columns: 1fr;
  }
  
  .manager-sidebar {
    order: 2;
  }
}

@media (max-width: 600px) {
  .demo-buttons {
    flex-direction: column;
  }
  
  .demo-buttons .btn {
    min-width: auto;
    width: 100%;
  }
}
```

### **Grille de Produits Adaptative**
```css
/* Grille responsive personnalisée */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}

@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: var(--spacing-md);
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-sm);
  }
}
```

## 🚀 **Configuration de Déploiement**

### **Variables d'Environnement**
```bash
# .env
VITE_APP_TITLE="Mon Gestionnaire de Produits"
VITE_APP_VERSION="1.0.0"
VITE_API_URL="https://api.monapp.com"
VITE_ENABLE_ANALYTICS="true"
```

### **Configuration Vite**
```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          utils: ['lodash', 'date-fns']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: true,
    open: true
  }
});
```

### **Configuration de Production**
```javascript
// config/production.js
export const productionConfig = {
  enableAnalytics: true,
  enableErrorReporting: true,
  enablePerformanceMonitoring: true,
  apiEndpoint: 'https://api.production.com',
  maxProductsPerPage: 20,
  enableCaching: true,
  cacheExpiration: 3600000 // 1 heure
};
```

## 🔌 **Intégrations et Extensions**

### **API Backend**
```javascript
// services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const productAPI = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },
  
  async create(product) {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return response.json();
  },
  
  async update(id, product) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return response.json();
  },
  
  async delete(id) {
    await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE'
    });
  }
};
```

### **Base de Données**
```javascript
// services/database.js
import { openDB } from 'idb';

const dbName = 'ProductManagerDB';
const dbVersion = 1;

export const initDB = async () => {
  return openDB(dbName, dbVersion, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('products')) {
        const store = db.createObjectStore('products', { keyPath: 'id' });
        store.createIndex('category', 'category');
        store.createIndex('price', 'price');
        store.createIndex('stock', 'stock');
      }
    }
  });
};

export const productDB = {
  async getAll() {
    const db = await initDB();
    return db.getAll('products');
  },
  
  async add(product) {
    const db = await initDB();
    return db.add('products', product);
  },
  
  async update(product) {
    const db = await initDB();
    return db.put('products', product);
  },
  
  async delete(id) {
    const db = await initDB();
    return db.delete('products', id);
  }
};
```

## 📊 **Analytics et Monitoring**

### **Google Analytics**
```javascript
// utils/analytics.js
export const initAnalytics = () => {
  if (import.meta.env.VITE_ENABLE_ANALYTICS === 'true') {
    // Initialisation de Google Analytics
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: 'Gestionnaire de Produits',
      page_location: window.location.href
    });
  }
};

export const trackEvent = (action, category, label) => {
  if (import.meta.env.VITE_ENABLE_ANALYTICS === 'true') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label
    });
  }
};
```

### **Error Reporting**
```javascript
// utils/errorReporting.js
export const reportError = (error, context) => {
  if (import.meta.env.VITE_ENABLE_ERROR_REPORTING === 'true') {
    // Envoyer l'erreur au service de reporting
    console.error('Error reported:', { error, context, timestamp: new Date().toISOString() });
  }
};
```

## 🎯 **Personnalisation Avancée**

### **Plugins Système**
```javascript
// plugins/pluginManager.js
class PluginManager {
  constructor() {
    this.plugins = new Map();
  }
  
  register(name, plugin) {
    this.plugins.set(name, plugin);
  }
  
  execute(name, data) {
    const plugin = this.plugins.get(name);
    if (plugin && typeof plugin.execute === 'function') {
      return plugin.execute(data);
    }
    return data;
  }
}

export const pluginManager = new PluginManager();

// Exemple de plugin
pluginManager.register('priceFormatter', {
  execute: (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  }
});
```

### **Hooks Personnalisés**
```javascript
// hooks/useProductActions.js
import { useCallback } from 'react';
import { useToast } from './useToast';

export const useProductActions = () => {
  const { showToast } = useToast();
  
  const handleProductAction = useCallback(async (action, product) => {
    try {
      // Logique de l'action
      const result = await action(product);
      
      // Notification de succès
      showToast('Succès', 'Action effectuée avec succès', 'success');
      
      return result;
    } catch (error) {
      // Gestion d'erreur
      showToast('Erreur', 'Une erreur est survenue', 'error');
      throw error;
    }
  }, [showToast]);
  
  return { handleProductAction };
};
```

---

**🎨 L'application est entièrement personnalisable !**

Utilisez ces configurations pour adapter l'application à vos besoins spécifiques.
