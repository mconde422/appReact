import { memo, useMemo } from 'react';
import { useTodo } from '../contexts/TodoContext';
import TodoItem from './TodoItem';

const TodoList = memo(() => {
  const { filteredTodos, loading, error } = useTodo();

  // Optimisation : mémoriser le rendu des tâches
  const todoItems = useMemo(() => {
    if (filteredTodos.length === 0) {
      return (
        <div className="empty-state">
          <p>Aucune tâche trouvée</p>
        </div>
      );
    }

    return filteredTodos.map(todo => (
      <TodoItem key={todo.id} todo={todo} />
    ));
  }, [filteredTodos]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Chargement des tâches...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <p>Erreur: {error}</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todoItems}
    </div>
  );
});

TodoList.displayName = 'TodoList';

export default TodoList;
