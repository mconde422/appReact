import { memo, useState } from 'react';
import './ProductCard.css';

const ProductCard = memo(({ product, onEdit, onDelete }) => {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(product);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(product.id);
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Rupture de stock', class: 'out-of-stock' };
    if (stock < 10) return { text: 'Stock faible', class: 'low-stock' };
    return { text: 'En stock', class: 'in-stock' };
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <div className="product-card" onClick={toggleDetails}>
      <div className="card-header">
        {product.imageUrl && (
          <div className="product-image">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div className="image-placeholder">📦</div>
          </div>
        )}
        
        <div className="product-basic-info">
          <h4 className="product-name">{product.name}</h4>
          <p className="product-category">{product.category}</p>
          {product.brand && (
            <p className="product-brand">Marque: {product.brand}</p>
          )}
        </div>

        <div className="product-price">
          <span className="price-value">{formatPrice(product.price)}</span>
        </div>
      </div>

      <div className="card-body">
        <p className="product-description">
          {product.description.length > 100 
            ? `${product.description.substring(0, 100)}...` 
            : product.description
          }
        </p>

        <div className="product-meta">
          <div className="stock-info">
            <span className={`stock-status ${stockStatus.class}`}>
              {stockStatus.text}
            </span>
            <span className="stock-quantity">
              Quantité: {product.stock}
            </span>
          </div>

          {product.sku && (
            <div className="sku-info">
              <span className="sku-label">SKU:</span>
              <span className="sku-value">{product.sku}</span>
            </div>
          )}
        </div>

        {showDetails && (
          <div className="product-details">
            <div className="details-grid">
              {product.weight && (
                <div className="detail-item">
                  <span className="detail-label">Poids:</span>
                  <span className="detail-value">{product.weight} kg</span>
                </div>
              )}
              
              {product.dimensions && (
                <div className="detail-item">
                  <span className="detail-label">Dimensions:</span>
                  <span className="detail-value">{product.dimensions}</span>
                </div>
              )}
              
              <div className="detail-item">
                <span className="detail-label">Créé le:</span>
                <span className="detail-value">{formatDate(product.createdAt)}</span>
              </div>
              
              {product.updatedAt !== product.createdAt && (
                <div className="detail-item">
                  <span className="detail-label">Modifié le:</span>
                  <span className="detail-value">{formatDate(product.updatedAt)}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button 
          onClick={handleEdit}
          className="edit-btn"
          title="Modifier le produit"
        >
          ✏️ Modifier
        </button>
        <button 
          onClick={handleDelete}
          className="delete-btn"
          title="Supprimer le produit"
        >
          🗑️ Supprimer
        </button>
      </div>

      <div className="card-footer">
        <button 
          onClick={toggleDetails}
          className="toggle-details-btn"
        >
          {showDetails ? 'Masquer les détails' : 'Voir les détails'}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
