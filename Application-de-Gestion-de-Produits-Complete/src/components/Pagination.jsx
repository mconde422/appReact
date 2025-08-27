import { memo, useMemo } from 'react';
import './Pagination.css';

const Pagination = memo(({ currentPage, totalPages, onPageChange }) => {
  // Calculer les pages à afficher
  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Si moins de 5 pages, afficher toutes
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Sinon, afficher une sélection intelligente
      if (currentPage <= 3) {
        // Près du début
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Près de la fin
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Au milieu
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  }, [currentPage, totalPages]);

  const handlePageChange = (page) => {
    if (typeof page === 'number' && page !== currentPage) {
      onPageChange(page);
    }
  };

  const goToFirstPage = () => {
    if (currentPage !== 1) {
      onPageChange(1);
    }
  };

  const goToLastPage = () => {
    if (currentPage !== totalPages) {
      onPageChange(totalPages);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="pagination">
      <div className="pagination-info">
        <span>
          Page {currentPage} sur {totalPages}
        </span>
      </div>

      <div className="pagination-controls">
        {/* Bouton première page */}
        <button
          onClick={goToFirstPage}
          disabled={currentPage === 1}
          className="pagination-btn first-page"
          title="Première page"
        >
          ⏮️
        </button>

        {/* Bouton page précédente */}
        <button
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          className="pagination-btn prev-page"
          title="Page précédente"
        >
          ◀️
        </button>

        {/* Numéros de pages */}
        <div className="page-numbers">
          {pageNumbers.map((page, index) => (
            <button
              key={index}
              onClick={() => handlePageChange(page)}
              className={`pagination-btn page-number ${
                page === currentPage ? 'active' : ''
              } ${page === '...' ? 'separator' : ''}`}
              disabled={page === '...'}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Bouton page suivante */}
        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="pagination-btn next-page"
          title="Page suivante"
        >
          ▶️
        </button>

        {/* Bouton dernière page */}
        <button
          onClick={goToLastPage}
          disabled={currentPage === totalPages}
          className="pagination-btn last-page"
          title="Dernière page"
        >
          ⏭️
        </button>
      </div>

      <div className="pagination-summary">
        <span>
          {totalPages} page{totalPages !== 1 ? 's' : ''} au total
        </span>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';

export default Pagination;
