import { memo } from 'react';

const WeatherDisplay = ({ weatherData, loading, error, onRefresh }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Récupération des données météo...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Erreur</h3>
          <p className="text-red-600 mb-6">{error}</p>
          <button onClick={onRefresh} className="btn-primary">
            🔄 Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🌤️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Prêt pour la météo</h3>
          <p className="text-gray-600">Entrez le nom d'une ville pour commencer</p>
        </div>
      </div>
    );
  }

  const { location, current, forecast } = weatherData;

  return (
    <div className="space-y-6">
      {/* En-tête avec informations de localisation */}
      <div className="card">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{location.name}</h2>
            <p className="text-gray-600">
              {location.state && `${location.state}, `}
              {location.country}
              {location.coordinates && (
                <span className="text-sm text-gray-500 ml-2">
                  ({location.coordinates.lat.toFixed(2)}, {location.coordinates.lon.toFixed(2)})
                </span>
              )}
            </p>
          </div>
          
          <button 
            onClick={onRefresh} 
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 text-2xl"
            title="Actualiser"
          >
            🔄
          </button>
        </div>
      </div>

      {/* Météo actuelle */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="text-center md:text-left">
            <div className="temperature-display mb-2">
              {current.temperature}°<span className="text-3xl">C</span>
            </div>
            <div className="text-gray-600">
              Ressenti: {current.feelsLike}°C
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-end space-x-4">
            <img 
              src={`https://openweathermap.org/img/wn/${current.icon}@2x.png`}
              alt={current.description}
              className="weather-icon"
            />
            <div className="text-center">
              <h3 className="weather-description font-semibold">{current.description}</h3>
              <p className="text-sm text-gray-500">
                Dernière mise à jour: {current.timestamp.toLocaleTimeString('fr-FR')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl mb-1">💨</div>
            <div className="text-sm text-gray-600 mb-1">Vent</div>
            <div className="font-semibold text-gray-800">
              {current.windSpeed} km/h {current.windDirection}
            </div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl mb-1">💧</div>
            <div className="text-sm text-gray-600 mb-1">Humidité</div>
            <div className="font-semibold text-gray-800">{current.humidity}%</div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl mb-1">📊</div>
            <div className="text-sm text-gray-600 mb-1">Pression</div>
            <div className="font-semibold text-gray-800">{current.pressure} hPa</div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl mb-1">👁️</div>
            <div className="text-sm text-gray-600 mb-1">Visibilité</div>
            <div className="font-semibold text-gray-800">{current.visibility} km</div>
          </div>
        </div>

        {/* Lever et coucher du soleil */}
        <div className="flex justify-center space-x-8">
          <div className="text-center">
            <div className="text-2xl mb-1">🌅</div>
            <div className="text-sm text-gray-600 mb-1">Lever</div>
            <div className="font-semibold text-gray-800">
              {current.sunrise.toLocaleTimeString('fr-FR', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl mb-1">🌇</div>
            <div className="text-sm text-gray-600 mb-1">Coucher</div>
            <div className="font-semibold text-gray-800">
              {current.sunset.toLocaleTimeString('fr-FR', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Prévisions sur 5 jours */}
      {forecast && forecast.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📅 Prévisions sur 5 jours</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {forecast.slice(0, 5).map((day, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="font-semibold text-gray-800 mb-2">
                  {day.date.toLocaleDateString('fr-FR', { 
                    weekday: 'short', 
                    day: 'numeric' 
                  })}
                </div>
                
                <div className="mb-3">
                  <img 
                    src={`https://openweathermap.org/img/wn/${day.mostFrequentWeather.toLowerCase()}@2x.png`}
                    alt="Météo"
                    className="w-12 h-12 mx-auto"
                  />
                </div>
                
                <div className="flex justify-center space-x-2 mb-2">
                  <span className="text-red-600 font-semibold">{day.maxTemp}°</span>
                  <span className="text-blue-600 font-semibold">{day.minTemp}°</span>
                </div>
                
                {day.forecasts[0]?.precipitation > 0 && (
                  <div className="text-sm text-blue-600">
                    💧 {Math.round(day.forecasts[0].precipitation)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(WeatherDisplay);
