## 📝 Application ToDo — Documentation complète

### Objectif
Gestionnaire de tâches avec ajout/édition/suppression, filtrage, recherche et persistance locale.

### Architecture et flux
- `src/main.jsx` monte `App` dans le DOM.
- `src/App.jsx` installe le contexte via `TodoProvider` et compose l’UI (`TodoForm`, `TodoFilters`, `TodoList`).
- `src/contexts/TodoContext.jsx` contient l’état global, le `reducer`, les actions et les valeurs calculées.
- `src/components/*` gèrent l’UI et appellent les actions du contexte.
- `src/hooks/useLocalStorage.js` et `src/hooks/useDebounce.js` offrent des utilitaires.

Flux: les composants déclenchent des actions (ex: `addTodo`, `toggleTodo`). Le `reducer` met à jour `state.todos`. Deux `useEffect` synchronisent le state avec `localStorage`. Les listes à afficher proviennent de `filteredTodos` (filtre + recherche).

### Détails par fichier

#### `src/main.jsx`
- Monte l’application en `StrictMode` et rend `<App />`.

#### `src/App.jsx`
- Enveloppe l’UI dans `<TodoProvider>`.
- Affiche l’entête, puis `TodoForm`, `TodoFilters`, `TodoList`, et le pied de page.

#### `src/contexts/TodoContext.jsx`
- `initialState`:
  - `todos`: liste d’objets `{ id, text, completed, createdAt, priority }`.
  - `loading`, `error`: réservés aux états de chargement/erreur (non utilisés activement ici mais prévus).
  - `filter`: `'all' | 'active' | 'completed'`.
  - `searchTerm`: chaîne de recherche.
- `todoReducer(state, action)` gère les actions:
  - `SET_LOADING`, `SET_ERROR`: mettent à jour les méta-états.
  - `SET_TODOS`: remplace toute la liste (chargement initial).
  - `ADD_TODO`: ajoute un todo en fin de liste.
  - `TOGGLE_TODO`: inverse `completed` d’un todo par `id`.
  - `UPDATE_TODO`: fusionne `updates` sur le todo ciblé.
  - `DELETE_TODO`: filtre le todo supprimé.
  - `SET_FILTER`: change le filtre courant.
  - `SET_SEARCH_TERM`: met à jour la recherche.
  - `CLEAR_COMPLETED`: supprime tous les todos terminés.
- Persistance `localStorage`:
  - Au montage: lit `todos` (JSON.parse) et déclenche `SET_TODOS`.
  - À chaque changement de `state.todos`: écrit dans `localStorage`.
- Actions exposées (fonctions):
  - `addTodo(text)`: construit un `newTodo` (id timestamp, texte trim, completed=false, createdAt, priority par défaut) puis `dispatch(ADD_TODO)`.
  - `toggleTodo(id)`: `dispatch(TOGGLE_TODO)`.
  - `updateTodo(id, updates)`: `dispatch(UPDATE_TODO)`.
  - `deleteTodo(id)`: `dispatch(DELETE_TODO)`.
  - `setFilter(filter)`: `dispatch(SET_FILTER)`.
  - `setSearchTerm(term)`: `dispatch(SET_SEARCH_TERM)`.
  - `clearCompleted()`: `dispatch(CLEAR_COMPLETED)`.
- Valeurs calculées:
  - `filteredTodos`: applique filtre (all/active/completed) + correspondance `searchTerm` sur `todo.text`.
  - `completedCount`, `activeCount`: comptages utiles à l’UI.
- `useTodo()`: hook d’accès au contexte; lève une erreur s’il est utilisé hors `TodoProvider`.

Pourquoi ce design:
- `Context + reducer` centralise l’état et évite le prop drilling. Les actions sont simples et testables.
- Persistance avec `localStorage` rend l’app autonome sans backend.

#### `src/components/TodoForm.jsx`
- États locaux: `text`.
- Fonctions:
  - `handleSubmit(e)`: empêche le rechargement, `addTodo(text.trim())`, vide le champ.
  - `handleChange(e)`: met à jour `text`.
- Rôle: point d’entrée pour créer de nouvelles tâches.

#### `src/components/TodoFilters.jsx`
- Consomme: `filter`, `setFilter`, `searchTerm`, `setSearchTerm`, `completedCount`, `activeCount`, `clearCompleted`.
- Utilise `useDebounce(searchTerm, 300)` pour illustrer la stratégie, même si la valeur débouncée n’est pas exploitée dans ce code (peut être branchée pour différer le filtrage).
- Fonctions:
  - `handleFilterChange(newFilter)`: change le filtre.
  - `handleSearchChange(e)`: met à jour la recherche.
  - `handleClearCompleted()`: supprime les tâches terminées.

#### `src/components/TodoList.jsx`
- Consomme: `filteredTodos`, `loading`, `error`.
- Mémorise le rendu via `useMemo` pour éviter des re-renders inutiles.
- Affiche des états vides, de chargement ou d’erreur, sinon map vers `TodoItem`.

#### `src/components/TodoItem.jsx`
- États locaux: `isEditing`, `editText`.
- Fonctions (mémorisées avec `useCallback`):
  - `handleToggle()`: coche/décoche la tâche.
  - `handleDelete()`: supprime la tâche.
  - `handleEdit()`: passe en mode édition et initialise `editText`.
  - `handleSave()`: valide et applique `updateTodo` si le texte a changé.
  - `handleCancel()`: sort de l’édition et restaure le texte initial.
  - `handleKeyPress(e)`: Enter = sauvegarde, Escape = annule.
- `priorityColors`: couleurs d’étiquette; `createdAt` formaté côté UI.

#### `src/hooks/useLocalStorage.js`
- `useLocalStorage(key, initialValue)`:
  - Initialise l’état depuis `localStorage[key]` si présent.
  - Retourne `[storedValue, setValue]` où `setValue` sérialise en JSON et écoute les événements `storage` inter-onglets.

#### `src/hooks/useDebounce.js`
- `useDebounce(value, delay)`:
  - Retourne une valeur mise à jour après `delay` ms sans nouvelle modification.
  - Utile pour réduire la fréquence de filtrage/requêtes lors d’une saisie.

### Relations clés
- Les composants ne manipulent pas directement le tableau de tâches: ils invoquent des actions du contexte.
- Le `reducer` est l’unique source de vérité des mutations.
- La persistance est transparente pour les composants.

### Points d’extension
- Remplacer `localStorage` par un backend: conserver les actions mais déclencher des appels API.
- Ajouter des tags/échéances: étendre le modèle de todo et adapter filtres et UI.
- Brancher réellement `useDebounce` pour différer l’application de `searchTerm`.

