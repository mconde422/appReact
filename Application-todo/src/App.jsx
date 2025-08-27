import { TodoProvider } from './contexts/TodoContext';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <TodoProvider>
      <div className="App">
        <header className="app-header">
          <h1>📝 Gestionnaire de Tâches Avancé</h1>
          <p>Application ToDo avec Context, Hooks personnalisés et Optimisations</p>
        </header>
        
        <main className="app-main">
          <TodoForm />
          <TodoFilters />
          <TodoList />
        </main>
        
        <footer className="app-footer">
          <p>Application React avec Context API et Hooks avancés</p>
        </footer>
      </div>
    </TodoProvider>
  );
}

export default App;
