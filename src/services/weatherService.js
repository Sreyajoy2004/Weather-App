// API configuration
const API_KEY = '77bc6eef5a5bfc6205e4a0c6bfbccc73'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Get current weather
export const getCurrentWeather = async (city, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${units}`
    );
    
    if (!response.ok) {
      throw new Error('City not found');
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Get 5-day forecast
export const getForecast = async (city, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${units}`
    );
    
    if (!response.ok) {
      throw new Error('Forecast not available');
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Get weather by coordinates (for "My Location" feature)
export const getWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
    );

    if (!response.ok) {
      throw new Error('Location weather unavailable');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Reverse geocode coordinates to the nearest known place name
export const getLocationNameByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Location lookup failed');
    }

    const data = await response.json();
    return data?.[0] ?? null;
  } catch (error) {
    throw error;
  }
};

// Helper: Get weather icon emoji
export const getWeatherIcon = (iconCode) => {
  const icons = {
    '01d': '☀️', '01n': '🌙',
    '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
  };
  return icons[iconCode] || '🌡️';
};

// Helper: Get background color based on temperature
export const getBackgroundColor = (temp) => {
  if (temp > 30) return 'from-[var(--hot-start)] to-[var(--hot-end)]';
  if (temp > 25) return 'from-[var(--warm-start)] to-[var(--warm-end)]';
  if (temp > 20) return 'from-[var(--mild-start)] to-[var(--mild-end)]';
  if (temp > 10) return 'from-[var(--cool-start)] to-[var(--cool-end)]';
  return 'from-[var(--cold-start)] to-[var(--cold-end)]';
};