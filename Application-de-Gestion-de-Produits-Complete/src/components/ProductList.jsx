import { memo } from 'react';
import ProductCard from './ProductCard';
import Pagination from './Pagination';
import './ProductList.css';

const ProductList = memo(({ 
  products, 
  onEdit, 
  onDelete, 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalProducts 
}) => {
  if (products.length === 0) {
    return (
      <div className="product-list-empty">
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>Aucun produit trouvé</h3>
          <p>
            {totalProducts === 0 
              ? 'Commencez par ajouter votre premier produit !' 
              : 'Aucun produit ne correspond à vos critères de recherche.'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="list-header">
        <h3>📋 Liste des Produits</h3>
        <div className="list-info">
          <span className="product-count">
            {totalProducts} produit{totalProducts !== 1 ? 's' : ''} trouvé{totalProducts !== 1 ? 's' : ''}
          </span>
          {totalPages > 1 && (
            <span className="page-info">
              Page {currentPage} sur {totalPages}
            </span>
          )}
        </div>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
});

ProductList.displayName = 'ProductList';

export default ProductList;
