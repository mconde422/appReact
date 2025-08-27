// Service météo utilisant l'API OpenWeatherMap avec clé API intégrée
class WeatherService {
  constructor() {
    // Clé API intégrée - pas besoin de la demander à l'utilisateur
    this.apiKey = '7a2459e25639005ab3efb822a40fca34';
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
    this.geoUrl = 'https://api.openweathermap.org/geo/1.0';
  }

  // Obtenir les coordonnées géographiques d'une ville
  async getCoordinates(city, country = '') {
    try {
      const query = country ? `${city},${country}` : city;
      const response = await fetch(
        `${this.geoUrl}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data || data.length === 0) {
        throw new Error('Ville non trouvée. Vérifiez l\'orthographe.');
      }

      return {
        lat: data[0].lat,
        lon: data[0].lon,
        name: data[0].name,
        country: data[0].country,
        state: data[0].state
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des coordonnées:', error);
      throw new Error(`Impossible de localiser la ville: ${error.message}`);
    }
  }

  // Obtenir la météo actuelle
  async getCurrentWeather(lat, lon) {
    try {
      const response = await fetch(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=fr`
      );

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 3.6), // Conversion m/s vers km/h
        windDirection: this.getWindDirection(data.wind.deg),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        visibility: data.visibility / 1000, // Conversion m vers km
        sunrise: new Date(data.sys.sunrise * 1000),
        sunset: new Date(data.sys.sunset * 1000),
        city: data.name,
        country: data.sys.country,
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erreur lors de la récupération de la météo actuelle:', error);
      throw new Error(`Impossible de récupérer la météo: ${error.message}`);
    }
  }

  // Obtenir les prévisions sur 5 jours
  async getForecast(lat, lon) {
    try {
      const response = await fetch(
        `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=fr`
      );

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      
      // Grouper les prévisions par jour
      const dailyForecasts = this.groupForecastsByDay(data.list);
      
      return dailyForecasts;
    } catch (error) {
      console.error('Erreur lors de la récupération des prévisions:', error);
      throw new Error(`Impossible de récupérer les prévisions: ${error.message}`);
    }
  }

  // Obtenir la météo complète (actuelle + prévisions)
  async getWeatherData(city, country = '') {
    try {
      // 1. Obtenir les coordonnées
      const coords = await this.getCoordinates(city, country);
      
      // 2. Obtenir la météo actuelle et les prévisions en parallèle
      const [currentWeather, forecast] = await Promise.all([
        this.getCurrentWeather(coords.lat, coords.lon),
        this.getForecast(coords.lat, coords.lon)
      ]);

      return {
        location: {
          name: coords.name,
          country: coords.country,
          state: coords.state,
          coordinates: {
            lat: coords.lat,
            lon: coords.lon
          }
        },
        current: currentWeather,
        forecast: forecast
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des données météo:', error);
      throw error;
    }
  }

  // Grouper les prévisions par jour
  groupForecastsByDay(forecastList) {
    const dailyForecasts = {};
    
    forecastList.forEach(forecast => {
      const date = new Date(forecast.dt * 1000);
      const dayKey = date.toISOString().split('T')[0];
      
      if (!dailyForecasts[dayKey]) {
        dailyForecasts[dayKey] = {
          date: date,
          forecasts: [],
          minTemp: Infinity,
          maxTemp: -Infinity,
          mostFrequentWeather: null,
          weatherCounts: {}
        };
      }

      const daily = dailyForecasts[dayKey];
      daily.forecasts.push({
        time: date,
        temperature: Math.round(forecast.main.temp),
        feelsLike: Math.round(forecast.main.feels_like),
        humidity: forecast.main.humidity,
        description: forecast.weather[0].description,
        icon: forecast.weather[0].icon,
        windSpeed: Math.round(forecast.wind.speed * 3.6),
        precipitation: forecast.pop * 100 // Probabilité de précipitation en %
      });

      // Mettre à jour les températures min/max
      daily.minTemp = Math.min(daily.minTemp, forecast.main.temp);
      daily.maxTemp = Math.max(daily.maxTemp, forecast.main.temp);

      // Compter les types de météo pour déterminer le plus fréquent
      const weatherType = forecast.weather[0].main;
      daily.weatherCounts[weatherType] = (daily.weatherCounts[weatherType] || 0) + 1;
    });

    // Déterminer le type de météo le plus fréquent pour chaque jour
    Object.values(dailyForecasts).forEach(day => {
      day.minTemp = Math.round(day.minTemp);
      day.maxTemp = Math.round(day.maxTemp);
      
      const mostFrequent = Object.entries(day.weatherCounts)
        .sort(([,a], [,b]) => b - a)[0];
      day.mostFrequentWeather = mostFrequent ? mostFrequent[0] : 'Clear';
    });

    return Object.values(dailyForecasts);
  }

  // Convertir les degrés en direction du vent
  getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  }

  // Obtenir l'icône météo appropriée
  getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  // Formater la température avec unité
  formatTemperature(temp) {
    return `${temp}°C`;
  }

  // Formater la vitesse du vent
  formatWindSpeed(speed) {
    return `${speed} km/h`;
  }

  // Formater l'humidité
  formatHumidity(humidity) {
    return `${humidity}%`;
  }

  // Formater la pression
  formatPressure(pressure) {
    return `${pressure} hPa`;
  }

  // Formater la visibilité
  formatVisibility(visibility) {
    return `${visibility} km`;
  }

  // Formater l'heure
  formatTime(date) {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  // Formater la date
  formatDate(date) {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
  }

  // Formater la date courte
  formatShortDate(date) {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    });
  }
}

export default new WeatherService();
