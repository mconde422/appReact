import { useCallback, memo } from 'react';
import { useTodo } from '../contexts/TodoContext';
import { useDebounce } from '../hooks/useDebounce';

const TodoFilters = memo(() => {
  const { 
    filter, 
    setFilter, 
    searchTerm, 
    setSearchTerm, 
    completedCount, 
    activeCount,
    clearCompleted 
  } = useTodo();

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, [setFilter]);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, [setSearchTerm]);

  const handleClearCompleted = useCallback(() => {
    clearCompleted();
  }, [clearCompleted]);

  return (
    <div className="todo-filters">
      <div className="search-section">
        <input
          type="text"
          placeholder="Rechercher des tâches..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>
      
      <div className="filter-section">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            Toutes ({activeCount + completedCount})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => handleFilterChange('active')}
          >
            Actives ({activeCount})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => handleFilterChange('completed')}
          >
            Terminées ({completedCount})
          </button>
        </div>
        
        {completedCount > 0 && (
          <button
            onClick={handleClearCompleted}
            className="clear-completed-btn"
          >
            Effacer terminées
          </button>
        )}
      </div>
    </div>
  );
});

TodoFilters.displayName = 'TodoFilters';

export default TodoFilters;
