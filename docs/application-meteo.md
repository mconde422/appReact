## 🌤️ Application Météo — Documentation complète

### Objectif
Recherche de la météo actuelle et prévisions sur 5 jours via OpenWeatherMap, avec saisie manuelle ou géolocalisation, gestion d’erreurs et rafraîchissement.

### Architecture et flux
- `src/App.jsx` orchestre l’UI: `WeatherForm` (saisie/recherches récentes) et `WeatherDisplay` (affichage), consomme le hook `useWeather`.
- `src/hooks/useWeather.js` centralise la logique métier: recherche, géolocalisation, stockage des recherches récentes, rafraîchissement, états `weatherData`, `loading`, `error`.
- `src/services/weatherService.js` encapsule l’API OpenWeatherMap et transforme les données.

Flux: `WeatherForm` appelle `onSearch` ou `onLocationSearch` → `useWeather` récupère via `weatherService` → `weatherData` alimente `WeatherDisplay`. Les erreurs et chargements sont surfacés pour l’UI.

### Détails par fichier

#### `src/App.jsx`
- États locaux: `showWelcome` (affichage d’accueil).
- Actions reliées au hook: `handleSearch`, `handleLocationSearch`, `handleClear`, `refreshWeather`, `clearError`.
- Passe `recentSearches` depuis `useWeather.getRecentSearches()` à `WeatherForm`.

#### `src/components/WeatherForm.jsx`
- États: `city`, `country`, `showRecent`.
- Fonctions:
  - `handleSubmit(e)`: valide `city`, appelle `onSearch(city, country)`.
  - `handleLocationSearch()`: délègue à `onLocationSearch()`.
  - `handleRecentSearch(searchTerm)`: parse "Ville, Pays", remplit les champs et déclenche `onSearch`.
  - `handleKeyPress(e)`: Enter soumet le formulaire.
  - `useEffect` document.click: ferme la liste des recherches récentes.

#### `src/components/WeatherDisplay.jsx`
- Gère trois états: chargement, erreur (avec bouton `onRefresh`), ou pas de données (écran d’attente).
- Affiche `location` (nom, pays, coordonnées), météo actuelle (`current`) et prévisions (`forecast`).
- Détail météo actuelle: température, ressenti, vent (avec direction), humidité, pression, visibilité, lever/coucher de soleil, icône.
- Prévisions 5 jours: regroupe par jour avec min/max et probabilité de précipitation, icône calculée.

#### `src/hooks/useWeather.js`
- États: `weatherData`, `loading`, `error`, `lastSearch`.
- Fonctions:
  - `searchWeather(city, country='')`: vérifie l’entrée → `weatherService.getWeatherData` → met à jour `weatherData`, `lastSearch`, et maintient les recherches récentes dans `localStorage` (max 5).
  - `searchWeatherByLocation()`: utilise `navigator.geolocation.getCurrentPosition` (promisifié) → récupère `currentWeather` et `forecast` en parallèle → construit un objet `weatherData` cohérent.
  - `getRecentSearches()`: lit `recentWeatherSearches` depuis `localStorage`.
  - `clearError()`: remet `error` à `null`.
  - `clearWeatherData()`: remet `weatherData` et `lastSearch`.
  - `refreshWeather()`: rejoue la dernière recherche (ville/pays ou position actuelle).

#### `src/services/weatherService.js`
- Champs:
  - `apiKey`, `baseUrl`, `geoUrl`.
- Méthodes principales:
  - `getCoordinates(city, country='')`: appelle `/geo/1.0/direct` (limite 5), valide la réponse et retourne `{ lat, lon, name, country, state }`.
  - `getCurrentWeather(lat, lon)`: appelle `/data/2.5/weather` (units=metric, lang=fr) et normalise en objet `current` prêt pour l’UI.
  - `getForecast(lat, lon)`: appelle `/data/2.5/forecast` puis `groupForecastsByDay`.
  - `getWeatherData(city, country)`: chaîne complète → coordonnées puis `Promise.all([current, forecast])` → objet `{ location, current, forecast }`.
- Méthodes utilitaires:
  - `groupForecastsByDay(list)`: regroupe par jour ISO, calcule min/max, compte les types météo et fixe `mostFrequentWeather`.
  - `getWindDirection(degrees)`: convertit en points cardinaux (N, NNE, …).
  - Helpers de formatage (`formatTemperature`, `formatWindSpeed`, etc.) pour un affichage cohérent.

Pourquoi ce design:
- Séparation claire: `useWeather` (orchestration UI) vs `weatherService` (accès API + transformation).
- Les erreurs sont catchées et transformées en messages utiles pour l’utilisateur.
- Préparation des données au plus près du service simplifie les composants.

### Relations clés
- `App` ne gère pas l’API directement; il délègue au hook et au service.
- Les composants UI restent simples, pilotés par `weatherData` et `loading/error`.

### Points d’extension
- Déplacer `apiKey` vers des variables d’environnement et un proxy backend.
- Ajouter un cache par ville (IndexDB) pour usage hors-ligne.
- Étendre les prévisions (graphes, détails horaires).

