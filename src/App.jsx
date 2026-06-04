import { useState, useEffect } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import HourlyForecast from './components/HourlyForecast';
import ForecastGraph from './components/ForecastGraph';
import LoadingSpinner from './components/LoadingSpinner';
import { getCurrentWeather, getForecast, getWeatherByCoords, getLocationNameByCoords } from './services/weatherService';

function App() {
  const [page, setPage] = useState('home');
  const [homeWeather, setHomeWeather] = useState(null);
  const [homeForecast, setHomeForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastSearched, setLastSearched] = useState('London');
  const [searchKey, setSearchKey] = useState(0);
  const [recentCities, setRecentCities] = useState([]);
  const [favoriteCities, setFavoriteCities] = useState([]);
  const [units, setUnits] = useState('metric');

  useEffect(() => {
    const savedCity = localStorage.getItem('lastWeatherCity');
    if (savedCity) {
      setLastSearched(savedCity);
    }

    const savedRecent = JSON.parse(localStorage.getItem('recentCities') || '[]');
    setRecentCities(savedRecent);

    const savedUnits = localStorage.getItem('preferredUnits');
    const initialUnits = savedUnits === 'imperial' ? 'imperial' : 'metric';
    setUnits(initialUnits);

    const savedFavorites = JSON.parse(localStorage.getItem('favoriteCities') || '[]');
    setFavoriteCities(savedFavorites);

    loadLocationWeather(savedCity || 'London', initialUnits);
  }, []);

  const saveRecentCity = (city) => {
    const recent = JSON.parse(localStorage.getItem('recentCities') || '[]');
    const normalizedCity = city.trim();
    const updated = [
      normalizedCity,
      ...recent.filter((saved) => saved.toLowerCase() !== normalizedCity.toLowerCase()),
    ];

    const trimmed = updated.slice(0, 5);
    localStorage.setItem('recentCities', JSON.stringify(trimmed));
    setRecentCities(trimmed);
  };

  const saveFavoriteCity = (city) => {
    const normalizedCity = city.trim();
    setFavoriteCities((previous) => {
      const updated = [
        normalizedCity,
        ...previous.filter((saved) => saved.toLowerCase() !== normalizedCity.toLowerCase()),
      ].slice(0, 6);
      localStorage.setItem('favoriteCities', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFavoriteCity = (city) => {
    const normalizedCity = city.trim();
    setFavoriteCities((previous) => {
      const updated = previous.filter((saved) => saved.toLowerCase() !== normalizedCity.toLowerCase());
      localStorage.setItem('favoriteCities', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleFavoriteCity = (city) => {
    const normalizedCity = city.trim();
    setFavoriteCities((previous) => {
      const exists = previous.some((saved) => saved.toLowerCase() === normalizedCity.toLowerCase());
      const updated = exists
        ? previous.filter((saved) => saved.toLowerCase() !== normalizedCity.toLowerCase())
        : [normalizedCity, ...previous.filter((saved) => saved.toLowerCase() !== normalizedCity.toLowerCase())].slice(0, 6);
      localStorage.setItem('favoriteCities', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleUnits = () => {
    const nextUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(nextUnits);
    localStorage.setItem('preferredUnits', nextUnits);

    if (currentWeather?.name) {
      fetchWeather(currentWeather.name, nextUnits);
    } else {
      fetchWeather(lastSearched, nextUnits);
    }
  };

  const fetchWeather = async (city, unitsToUse = units) => {
    setLoading(true);
    setError('');

    try {
      const weatherData = await getCurrentWeather(city, unitsToUse);
      const forecastData = await getForecast(city, unitsToUse);

      setHomeWeather(weatherData);
      setHomeForecast(forecastData);
      setLastSearched(city);
      localStorage.setItem('lastWeatherCity', city);
      saveRecentCity(city);
    } catch (err) {
      setError(err.message || 'Unable to load weather');
      setHomeWeather(null);
      setHomeForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const loadLocationWeather = async (fallbackCity, unitsToUse = units) => {
    setLoading(true);
    setError('');

    if (!navigator.geolocation) {
      await fetchWeather(fallbackCity, unitsToUse);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const coords = position.coords;
          const locationData = await getLocationNameByCoords(coords.latitude, coords.longitude);
          const weatherData = await getWeatherByCoords(coords.latitude, coords.longitude, unitsToUse);
          if (!weatherData?.name) {
            throw new Error('Location weather unavailable');
          }

          const placeName = locationData?.name || weatherData.name;
          const forecastData = await getForecast(placeName, unitsToUse);
          setHomeWeather({ ...weatherData, name: placeName });
          setHomeForecast(forecastData);
          setLastSearched(placeName);
          localStorage.setItem('lastWeatherCity', placeName);
          saveRecentCity(placeName);
        } catch (err) {
          await fetchWeather(fallbackCity, unitsToUse);
        } finally {
          setLoading(false);
        }
      },
      async () => {
        await fetchWeather(fallbackCity, unitsToUse);
      }
    );
  };

  const handleSearch = (city) => {
    setPage('home');
    fetchWeather(city);
  };

  const handlePageToggle = () => {
    setSearchKey((prev) => prev + 1);
    setPage((prev) => (prev === 'search' || prev === 'forecast' ? 'home' : 'search'));
  };

  const goToForecast = () => {
    if (homeForecast) {
      setPage('forecast');
    }
  };

  const currentWeather = homeWeather;
  const currentForecast = homeForecast;
  const isSearchPage = page === 'search';
  const isForecastPage = page === 'forecast';
  const isCurrentFavorite = currentWeather
    ? favoriteCities.some((saved) => saved.toLowerCase() === currentWeather.name.toLowerCase())
    : false;
  const pageBg = isForecastPage
    ? 'bg-black'
    : isSearchPage
    ? 'bg-gradient-to-br from-[#0b163c] via-slate-700 to-slate-300'
    : 'bg-gradient-to-br from-[#0d1d44] via-slate-700 to-slate-300';
  const unitLabel = units === 'metric' ? '°C' : '°F';
  const windUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <div className={`min-h-dvh transition-all duration-1000 px-3 py-4 sm:px-6 sm:py-5 relative ${pageBg}`}>
      <div className={`relative z-10 ${isForecastPage ? 'max-w-full' : 'max-w-2xl mx-auto'}`}>
        <div className="relative flex items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 pt-4 sm:pt-8">
          <button
            type="button"
            onClick={handlePageToggle}
            className={`inline-flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${isSearchPage || isForecastPage ? 'border-white/15 bg-slate-950/20 text-white/90 shadow-slate-950/10 hover:bg-slate-950/25' : 'border-slate-200/30 bg-white/95 text-slate-900 shadow-slate-400/10 hover:bg-white'}`}
            aria-label={isSearchPage || isForecastPage ? 'Back to current location' : 'Open city manager'}
          >
            {isSearchPage || isForecastPage ? <ArrowLeft size={20} /> : <Search size={20} />}
          </button>

          <div className="text-center flex-1">
            {isSearchPage ? (
              <h1 className="text-2xl sm:text-3xl font-semibold mb-0 sm:text-4xl text-white drop-shadow-lg">
                Manage Cities
              </h1>
            ) : isForecastPage ? (
              <h1 className="text-2xl sm:text-3xl font-semibold mb-0 sm:text-4xl text-white drop-shadow-lg">
                Forecast Graph
              </h1>
            ) : null}
          </div>

          <button
            type="button"
            onClick={toggleUnits}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/95 text-slate-900 shadow-slate-400/10 transition active:scale-95 hover:bg-slate-100 text-base sm:text-sm font-semibold"
            aria-label={units === 'metric' ? 'Switch to Fahrenheit' : 'Switch to Celsius'}
          >
            {units === 'metric' ? '°F' : '°C'}
          </button>
        </div>

        {isSearchPage ? (
          <>
            {favoriteCities.length > 0 ? (
              <div className="mb-4 rounded-3xl border border-white/20 bg-white/10 p-4 text-slate-100">
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-slate-300">Favorite Cities</div>
                <div className="flex flex-wrap gap-2">
                  {favoriteCities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => handleSearch(city)}
                      className="rounded-full border border-slate-300/40 bg-slate-900/20 px-3 py-2 text-sm text-slate-100 transition hover:border-slate-100/40 hover:bg-slate-900/40"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <SearchBar
              onSearch={handleSearch}
              loading={loading}
              variant="search"
              resetKey={searchKey}
              recentCities={recentCities}
            />
          </>
        ) : null}

        {isForecastPage ? (
          <ForecastGraph forecast={currentForecast} weather={currentWeather} units={units} />
        ) : null}

        {error && (
          <div className={`${isSearchPage ? 'bg-red-500/20 text-white border-red-400/40' : 'bg-red-600/30 text-sky-950 border-red-400/50'} mt-4 rounded-2xl sm:rounded-xl border p-4 text-center font-semibold text-sm sm:text-base`}>
            {error}
          </div>
        )}

        {page === 'home' && loading && (
          <div className="mt-8">
            <LoadingSpinner />
          </div>
        )}

        {page === 'home' && !loading && currentWeather && (
          <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
            <WeatherCard
              weather={currentWeather}
              forecast={currentForecast}
              units={units}
              isFavorite={isCurrentFavorite}
              onToggleFavorite={() => toggleFavoriteCity(currentWeather.name)}
            />
            {currentForecast && <HourlyForecast forecast={currentForecast} weather={currentWeather} />}
            {currentForecast && <Forecast forecast={currentForecast} onClick={goToForecast} />}
          </div>
        )}

        {page === 'home' && !loading && !currentWeather && !error && (
          <div className="mt-8 rounded-2xl sm:rounded-3xl border border-white/20 bg-white/20 p-4 sm:p-6 text-center text-slate-900 shadow-xl shadow-sky-200/20">
            <p className="text-sm sm:text-base font-medium">Fetching your local weather. Please allow location access if prompted.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
