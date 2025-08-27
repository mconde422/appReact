import { useState, useCallback, useEffect } from 'react';

const WeatherForm = ({ onSearch, onLocationSearch, loading, recentSearches = [] }) => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [showRecent, setShowRecent] = useState(false);

  // Gérer la soumission du formulaire
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim(), country.trim());
    }
  }, [city, country, onSearch]);

  // Gérer la recherche par géolocalisation
  const handleLocationSearch = useCallback(() => {
    onLocationSearch();
  }, [onLocationSearch]);

  // Gérer la sélection d'une recherche récente
  const handleRecentSearch = useCallback((searchTerm) => {
    const [cityPart, countryPart] = searchTerm.split(', ').map(s => s.trim());
    setCity(cityPart);
    setCountry(countryPart || '');
    onSearch(cityPart, countryPart || '');
    setShowRecent(false);
  }, [onSearch]);

  // Gérer la touche Entrée
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  }, [handleSubmit]);

  // Fermer la liste des recherches récentes en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = () => setShowRecent(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="card space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">🌤️ Recherche Météo</h2>
        <p className="text-gray-600">Entrez le nom d'une ville pour obtenir la météo en temps réel</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              Ville *
            </label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ex: Paris, Londres, New York..."
              required
              disabled={loading}
              className="input-field"
            />
          </div>
          
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
              Pays (optionnel)
            </label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ex: France, UK, USA..."
              disabled={loading}
              className="input-field"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={!city.trim() || loading}
            className="btn-primary flex-1"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600 mx-auto"></div>
                <span>Recherche...</span>
              </>
            ) : (
              <>
                <span>🔍</span>
                <span>Rechercher</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleLocationSearch}
            disabled={loading}
            className="btn-secondary flex-1"
            title="Utiliser ma position actuelle"
          >
            <span>📍</span>
            <span>Ma Position</span>
          </button>
        </div>
      </form>

      {/* Recherches récentes */}
      {recentSearches.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">🔍 Recherches Récentes</h3>
            <button
              type="button"
              onClick={() => setShowRecent(!showRecent)}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              {showRecent ? 'Masquer' : 'Afficher'}
            </button>
          </div>
          
          {showRecent && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleRecentSearch(search)}
                  className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  <span className="text-gray-600">📍</span>
                  <span className="ml-2 text-gray-800">{search}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Informations sur l'API */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <p className="text-blue-800 font-medium mb-1">
          💡 <strong>API OpenWeatherMap</strong> - Données météo en temps réel
        </p>
        <p className="text-blue-700 text-sm">
          Prévisions sur 5 jours • Mise à jour toutes les 10 minutes
        </p>
      </div>
    </div>
  );
};

export default WeatherForm;
