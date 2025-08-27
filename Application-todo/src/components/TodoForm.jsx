import { useState, useCallback, memo } from 'react';
import { useTodo } from '../contexts/TodoContext';

const TodoForm = memo(() => {
  const [text, setText] = useState('');
  const { addTodo } = useTodo();

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  }, [text, addTodo]);

  const handleChange = useCallback((e) => {
    setText(e.target.value);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-group">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Ajouter une nouvelle tâche..."
          className="todo-input"
          maxLength={100}
        />
        <button 
          type="submit" 
          className="add-btn"
          disabled={!text.trim()}
        >
          Ajouter
        </button>
      </div>
    </form>
  );
});

TodoForm.displayName = 'TodoForm';

export default TodoForm;
