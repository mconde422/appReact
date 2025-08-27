import { memo, useCallback } from 'react';
import './ProductSearch.css';

const ProductSearch = memo(({ 
  searchTerm, 
  onSearch, 
  categoryFilter, 
  onCategoryFilter, 
  categories, 
  sortBy, 
  sortOrder, 
  onSort 
}) => {
  const handleSearchChange = useCallback((e) => {
    onSearch(e.target.value);
  }, [onSearch]);

  const handleCategoryChange = useCallback((e) => {
    onCategoryFilter(e.target.value);
  }, [onCategoryFilter]);

  const handleSortChange = useCallback((field) => {
    onSort(field);
  }, [onSort]);

  const getSortIcon = (field) => {
    if (sortBy !== field) return '↕️';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const getSortLabel = (field) => {
    const labels = {
      name: 'Nom',
      price: 'Prix',
      stock: 'Stock',
      category: 'Catégorie',
      createdAt: 'Date de création'
    };
    return labels[field] || field;
  };

  return (
    <div className="product-search">
      {/* Barre de recherche */}
      <div className="search-section">
        <label htmlFor="search-input" className="search-label">
          🔍 Rechercher
        </label>
        <input
          type="text"
          id="search-input"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Rechercher par nom, description..."
          className="search-input"
        />
        {searchTerm && (
          <button 
            onClick={() => onSearch('')}
            className="clear-search-btn"
            title="Effacer la recherche"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filtre par catégorie */}
      <div className="filter-section">
        <label htmlFor="category-filter" className="filter-label">
          📂 Catégorie
        </label>
        <select
          id="category-filter"
          value={categoryFilter}
          onChange={handleCategoryChange}
          className="category-select"
        >
          <option value="all">Toutes les catégories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Options de tri */}
      <div className="sort-section">
        <label className="sort-label">🔄 Trier par</label>
        <div className="sort-options">
          {['name', 'price', 'stock', 'category', 'createdAt'].map(field => (
            <button
              key={field}
              onClick={() => handleSortChange(field)}
              className={`sort-btn ${sortBy === field ? 'active' : ''}`}
              title={`Trier par ${getSortLabel(field)}`}
            >
              <span className="sort-text">{getSortLabel(field)}</span>
              <span className="sort-icon">{getSortIcon(field)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Résumé des filtres actifs */}
      {(searchTerm || categoryFilter !== 'all') && (
        <div className="active-filters">
          <h4>Filtres actifs:</h4>
          <div className="filter-tags">
            {searchTerm && (
              <span className="filter-tag">
                Recherche: "{searchTerm}"
                <button 
                  onClick={() => onSearch('')}
                  className="remove-filter-btn"
                >
                  ✕
                </button>
              </span>
            )}
            {categoryFilter !== 'all' && (
              <span className="filter-tag">
                Catégorie: {categoryFilter}
                <button 
                  onClick={() => onCategoryFilter('all')}
                  className="remove-filter-btn"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

ProductSearch.displayName = 'ProductSearch';

export default ProductSearch;
