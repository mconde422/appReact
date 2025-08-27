import { useState, useEffect, useCallback, useMemo } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import ProductSearch from './ProductSearch';
import ProductStats from './ProductStats';
import { loadSampleProducts, resetToSampleProducts } from '../data/sampleProducts';
import './ProductManager.css';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Charger les produits depuis le localStorage au montage
  useEffect(() => {
    try {
      setLoading(true);
      const loadedProducts = loadSampleProducts();
      setProducts(loadedProducts);
      setError(null);
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
      setError('Erreur lors du chargement des produits. Utilisation des données par défaut.');
      // En cas d'erreur, utiliser un tableau vide et laisser l'utilisateur réinitialiser
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sauvegarder les produits dans le localStorage
  useEffect(() => {
    if (products.length > 0) {
      try {
        localStorage.setItem('products', JSON.stringify(products));
      } catch (error) {
        console.error('Erreur lors de la sauvegarde:', error);
        setError('Erreur lors de la sauvegarde des données.');
      }
    }
  }, [products]);

  // Filtrer et trier les produits
  const processedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    // Trier les produits
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      // Gestion des valeurs numériques
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // Gestion des chaînes de caractères
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
        if (sortOrder === 'asc') {
          return aValue.localeCompare(bValue);
        } else {
          return bValue.localeCompare(aValue);
        }
      }

      return 0;
    });

    return filtered;
  }, [products, searchTerm, categoryFilter, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(processedProducts.length / productsPerPage);
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return processedProducts.slice(startIndex, endIndex);
  }, [processedProducts, currentPage, productsPerPage]);

  // Ajouter un nouveau produit
  const handleAddProduct = useCallback((productData) => {
    try {
      const newProduct = {
        id: Date.now(),
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setProducts(prev => [...prev, newProduct]);
      setShowForm(false);
      setCurrentPage(1); // Retour à la première page
      setError(null);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du produit:', error);
      setError('Erreur lors de l\'ajout du produit.');
    }
  }, []);

  // Mettre à jour un produit existant
  const handleUpdateProduct = useCallback((productId, updatedData) => {
    try {
      setProducts(prev => prev.map(product => 
        product.id === productId 
          ? { ...product, ...updatedData, updatedAt: new Date().toISOString() }
          : product
      ));
      setShowForm(false);
      setEditingProduct(null);
      setError(null);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du produit:', error);
      setError('Erreur lors de la mise à jour du produit.');
    }
  }, []);

  // Supprimer un produit
  const handleDeleteProduct = useCallback((productId) => {
    try {
      if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        setProducts(prev => prev.filter(product => product.id !== productId));
        setError(null);
        
        // Ajuster la pagination si nécessaire
        if (currentProducts.length === 1 && currentPage > 1) {
          setCurrentPage(prev => prev - 1);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du produit:', error);
      setError('Erreur lors de la suppression du produit.');
    }
  }, [currentProducts.length, currentPage]);

  // Gérer la recherche
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Retour à la première page lors d'une recherche
  }, []);

  // Gérer le filtre de catégorie
  const handleCategoryFilter = useCallback((category) => {
    setCategoryFilter(category);
    setCurrentPage(1); // Retour à la première page lors d'un changement de filtre
  }, []);

  // Gérer le tri
  const handleSort = useCallback((field, order) => {
    setSortBy(field);
    setSortOrder(order);
    setCurrentPage(1); // Retour à la première page lors d'un changement de tri
  }, []);

  // Gérer le changement de page
  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  // Afficher le formulaire d'ajout
  const handleShowAddForm = useCallback(() => {
    setEditingProduct(null);
    setShowForm(true);
    setError(null);
  }, []);

  // Éditer un produit
  const handleEditProduct = useCallback((product) => {
    setEditingProduct(product);
    setShowForm(true);
    setError(null);
  }, []);

  // Fermer le formulaire
  const handleCloseForm = useCallback(() => {
    setShowForm(false);
    setEditingProduct(null);
    setError(null);
  }, []);

  // Réinitialiser aux données d'exemple
  const handleResetToSample = useCallback(() => {
    try {
      if (window.confirm('Voulez-vous réinitialiser aux données d\'exemple ? Cela remplacera toutes les données actuelles.')) {
        setLoading(true);
        const sampleData = resetToSampleProducts();
        setProducts(sampleData);
        setSearchTerm('');
        setCategoryFilter('all');
        setSortBy('name');
        setSortOrder('asc');
        setCurrentPage(1);
        setError(null);
      }
    } catch (error) {
      console.error('Erreur lors de la réinitialisation:', error);
      setError('Erreur lors de la réinitialisation.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtenir les catégories uniques
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(product => product.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Calculer les statistiques
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, product) => sum + (product.price * product.stock), 0);
    const lowStockProducts = products.filter(product => product.stock < 10).length;
    const outOfStockProducts = products.filter(product => product.stock === 0).length;

    return {
      totalProducts,
      totalValue: totalValue.toFixed(2),
      lowStockProducts,
      outOfStockProducts
    };
  }, [products]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement des produits...</p>
      </div>
    );
  }

  return (
    <div className="product-manager">
      <header className="manager-header">
        <h1>🏪 Gestionnaire de Produits</h1>
        <p>Gérez votre inventaire de produits efficacement</p>
        
        {/* Boutons de démonstration */}
        <div className="demo-buttons">
          <button 
            onClick={handleResetToSample}
            className="btn btn-secondary"
            title="Réinitialiser aux données d'exemple"
          >
            🔄 Réinitialiser aux Données d'Exemple
          </button>
          <button 
            onClick={handleShowAddForm}
            className="btn btn-primary"
            title="Ajouter un nouveau produit"
          >
            ➕ Ajouter un Produit
          </button>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          <span className="error-message">{error}</span>
          <button 
            className="error-close" 
            onClick={() => setError(null)}
            title="Fermer l'erreur"
          >
            ✕
          </button>
        </div>
      )}

      <div className="manager-content">
        <div className="manager-sidebar">
          <ProductStats stats={stats} />
          
          <div className="action-section">
            <h3>🎯 Actions Rapides</h3>
            <button 
              onClick={handleShowAddForm}
              className="add-product-btn"
            >
              ➕ Ajouter un Produit
            </button>
            
            <button 
              onClick={handleResetToSample}
              className="btn btn-secondary"
              style={{ marginTop: '10px', width: '100%' }}
            >
              🔄 Réinitialiser
            </button>
          </div>

          <div className="filters-section">
            <h3>🔍 Filtres et Recherche</h3>
            <ProductSearch 
              searchTerm={searchTerm}
              onSearch={handleSearch}
              categoryFilter={categoryFilter}
              onCategoryFilter={handleCategoryFilter}
              categories={categories}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={handleSort}
            />
          </div>
        </div>

        <div className="manager-main">
          <ProductList 
            products={currentProducts}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalProducts={processedProducts.length}
          />
        </div>
      </div>

      {showForm && (
        <div className="form-overlay">
          <ProductForm 
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
            onCancel={handleCloseForm}
            categories={categories}
          />
        </div>
      )}
    </div>
  );
};

export default ProductManager;
