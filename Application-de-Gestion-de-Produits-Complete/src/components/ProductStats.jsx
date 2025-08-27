import { memo } from 'react';
import './ProductStats.css';

const ProductStats = memo(({ stats }) => {
  const { totalProducts, totalValue, lowStockProducts, outOfStockProducts } = stats;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(value);
  };

  const getStockAlertClass = (count) => {
    if (count === 0) return 'good';
    if (count <= 5) return 'warning';
    return 'danger';
  };

  return (
    <div className="product-stats">
      <h3>📊 Statistiques</h3>
      
      <div className="stats-grid">
        {/* Total des produits */}
        <div className="stat-card total-products">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <div className="stat-value">{totalProducts}</div>
            <div className="stat-label">Produits</div>
          </div>
        </div>

        {/* Valeur totale */}
        <div className="stat-card total-value">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(totalValue)}</div>
            <div className="stat-label">Valeur totale</div>
          </div>
        </div>

        {/* Stock faible */}
        <div className={`stat-card low-stock ${getStockAlertClass(lowStockProducts)}`}>
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <div className="stat-value">{lowStockProducts}</div>
            <div className="stat-label">Stock faible</div>
          </div>
        </div>

        {/* Rupture de stock */}
        <div className={`stat-card out-of-stock ${getStockAlertClass(outOfStockProducts)}`}>
          <div className="stat-icon">🚫</div>
          <div className="stat-content">
            <div className="stat-value">{outOfStockProducts}</div>
            <div className="stat-label">Rupture</div>
          </div>
        </div>
      </div>

      {/* Résumé des alertes */}
      {(lowStockProducts > 0 || outOfStockProducts > 0) && (
        <div className="stock-alerts">
          <h4>🚨 Alertes de Stock</h4>
          
          {outOfStockProducts > 0 && (
            <div className="alert-item critical">
              <span className="alert-icon">🚫</span>
              <span className="alert-text">
                {outOfStockProducts} produit{outOfStockProducts !== 1 ? 's' : ''} en rupture de stock
              </span>
            </div>
          )}
          
          {lowStockProducts > 0 && (
            <div className="alert-item warning">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">
                {lowStockProducts} produit{lowStockProducts !== 1 ? 's' : ''} avec un stock faible
              </span>
            </div>
          )}
        </div>
      )}

      {/* Indicateurs de performance */}
      <div className="performance-indicators">
        <h4>📈 Indicateurs</h4>
        
        <div className="indicator-item">
          <span className="indicator-label">Taux de disponibilité:</span>
          <span className="indicator-value">
            {totalProducts > 0 
              ? `${Math.round(((totalProducts - outOfStockProducts) / totalProducts) * 100)}%`
              : 'N/A'
            }
          </span>
        </div>
        
        <div className="indicator-item">
          <span className="indicator-label">Valeur moyenne par produit:</span>
          <span className="indicator-value">
            {totalProducts > 0 
              ? formatCurrency(totalValue / totalProducts)
              : 'N/A'
            }
          </span>
        </div>
      </div>
    </div>
  );
});

ProductStats.displayName = 'ProductStats';

export default ProductStats;
