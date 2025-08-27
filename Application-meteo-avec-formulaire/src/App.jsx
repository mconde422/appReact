import { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherDisplay from './components/WeatherDisplay';
import { useWeather } from './hooks/useWeather';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const {
    weatherData,
    loading,
    error,
    lastSearch,
    searchWeather,
    searchWeatherByLocation,
    getRecentSearches,
    clearError,
    clearWeatherData,
    refreshWeather
  } = useWeather();

  const handleSearch = (city, country) => {
    searchWeather(city, country);
    setShowWelcome(false);
  };

  const handleLocationSearch = () => {
    searchWeatherByLocation();
    setShowWelcome(false);
  };

  const handleClear = () => {
    clearWeatherData();
    setShowWelcome(true);
  };

  const recentSearches = getRecentSearches();

  return (
    <div className="min-h-screen bg-gradient-to-br">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-2">
              🌤️ Météo en Temps Réel
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Obtenez la météo actuelle et les prévisions sur 5 jours pour n'importe quelle ville du monde
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weather Form */}
          <div className="space-y-6">
            <WeatherForm
              onSearch={handleSearch}
              onLocationSearch={handleLocationSearch}
              loading={loading}
              recentSearches={recentSearches}
            />
          </div>

          {/* Weather Display */}
          <div className="space-y-6">
            <WeatherDisplay
              weatherData={weatherData}
              loading={loading}
              error={error}
              onRefresh={refreshWeather}
            />
          </div>
        </div>

        {/* Additional Actions */}
        {weatherData && (
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={refreshWeather}
              disabled={loading}
              className="btn-primary"
            >
              <span>🔄</span>
              <span>Actualiser</span>
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="btn-secondary"
            >
              <span>🗑️</span>
              <span>Effacer</span>
            </button>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <p className="text-red-800">{error}</p>
              </div>
              <button
                onClick={clearError}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white/80 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p>🌤️ Application Météo - Données OpenWeatherMap</p>
            <p className="text-sm mt-2">Développé avec React et CSS moderne</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
