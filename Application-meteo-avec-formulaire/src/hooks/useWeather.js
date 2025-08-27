import { useState, useCallback } from 'react';
import weatherService from '../services/weatherService';

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearch, setLastSearch] = useState('');

  // Rechercher la météo pour une ville
  const searchWeather = useCallback(async (city, country = '') => {
    if (!city || city.trim() === '') {
      setError('Veuillez entrer le nom d\'une ville');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Utiliser le service météo pour obtenir toutes les données
      const data = await weatherService.getWeatherData(city.trim(), country.trim());
      
      setWeatherData(data);
      setLastSearch(`${city}${country ? `, ${country}` : ''}`);
      
      // Sauvegarder la recherche dans le localStorage
      const recentSearches = JSON.parse(localStorage.getItem('recentWeatherSearches') || '[]');
      const searchTerm = `${city}${country ? `, ${country}` : ''}`;
      
      if (!recentSearches.includes(searchTerm)) {
        const updatedSearches = [searchTerm, ...recentSearches.slice(0, 4)]; // Garder les 5 dernières
        localStorage.setItem('recentWeatherSearches', JSON.stringify(updatedSearches));
      }
      
    } catch (err) {
      console.error('Erreur lors de la recherche météo:', err);
      setError(err.message || 'Une erreur est survenue lors de la recherche');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Rechercher la météo par géolocalisation
  const searchWeatherByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('La géolocalisation n\'est pas supportée par votre navigateur');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 600000 // 10 minutes
        });
      });

      const { latitude, longitude } = position.coords;
      
      // Obtenir la météo actuelle et les prévisions par coordonnées
      const [currentWeather, forecast] = await Promise.all([
        weatherService.getCurrentWeather(latitude, longitude),
        weatherService.getForecast(latitude, longitude)
      ]);

      // Créer un objet de données cohérent avec la structure attendue
      const data = {
        location: {
          name: 'Votre position',
          country: 'Localisation',
          state: '',
          coordinates: {
            lat: latitude,
            lon: longitude
          }
        },
        current: currentWeather,
        forecast: forecast
      };

      setWeatherData(data);
      setLastSearch('Votre position actuelle');
      
    } catch (err) {
      console.error('Erreur lors de la géolocalisation:', err);
      if (err.code === 1) {
        setError('Accès à la géolocalisation refusé. Autorisez l\'accès dans les paramètres de votre navigateur.');
      } else if (err.code === 2) {
        setError('Position indisponible. Vérifiez votre connexion GPS.');
      } else if (err.code === 3) {
        setError('Délai de géolocalisation dépassé. Réessayez.');
      } else {
        setError('Erreur de géolocalisation. Réessayez ou utilisez la recherche manuelle.');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtenir les recherches récentes
  const getRecentSearches = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('recentWeatherSearches') || '[]');
    } catch {
      return [];
    }
  }, []);

  // Effacer l'erreur
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Effacer les données météo
  const clearWeatherData = useCallback(() => {
    setWeatherData(null);
    setError(null);
    setLastSearch('');
  }, []);

  // Rafraîchir les données météo
  const refreshWeather = useCallback(async () => {
    if (lastSearch && lastSearch !== 'Votre position actuelle') {
      const [city, country] = lastSearch.split(', ').map(s => s.trim());
      await searchWeather(city, country);
    } else if (lastSearch === 'Votre position actuelle') {
      await searchWeatherByLocation();
    }
  }, [lastSearch, searchWeather, searchWeatherByLocation]);

  return {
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
  };
};
