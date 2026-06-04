import { Clock, Droplets, Star, Thermometer, Wind, Sunrise, Sunset } from 'lucide-react';
import { getWeatherIcon } from '../services/weatherService';

const WeatherCard = ({ weather, forecast, units, isFavorite, onToggleFavorite }) => {
  if (!weather) return null;

  const rainChance = forecast?.list?.slice(0, 8).reduce((max, item) => {
    const chance = Math.round((item.pop ?? 0) * 100);
    return Math.max(max, chance);
  }, 0);

  const localTime = weather.dt != null && weather.timezone != null
    ? (() => {
        const cityDate = new Date((weather.dt + weather.timezone) * 1000);
        const hours = cityDate.getUTCHours().toString().padStart(2, '0');
        const minutes = cityDate.getUTCMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
      })()
    : null;

  const windUnit = units === 'imperial' ? 'mph' : 'm/s';
  const temperatureUnit = units === 'imperial' ? '°F' : '°C';

  return (
    <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-slate-100 bg-slate-950/20 border border-white/10 shadow-lg shadow-slate-950/10 backdrop-blur-lg">
      <div className="flex items-start justify-between gap-4">
        <div className="text-center flex-1">
          <div className="text-5xl sm:text-7xl mb-2">{getWeatherIcon(weather.weather[0].icon)}</div>
          <div className="text-5xl sm:text-7xl lg:text-8xl font-semibold leading-none text-slate-200 sm:-mt-5">{Math.round(weather.main.temp)}{temperatureUnit}</div>
          <div className="text-base sm:text-lg capitalize mb-1 text-slate-300 font-semibold mt-2 sm:mt-3">{weather.weather[0].description}</div>
          <div className="text-sm sm:text-base text-slate-300 font-medium mt-1 sm:mt-2">
            {weather.name}, {weather.sys.country}
          </div>
          <div className="mt-2 flex flex-col items-center gap-2 text-xs sm:text-sm text-slate-400 sm:flex-row sm:justify-center">
            {localTime ? (
              <div className="inline-flex items-center gap-1">
                <Clock size={14} />
                Local time: {localTime}
              </div>
            ) : null}
            <div className="inline-flex items-center gap-1">
              <Sunrise size={14} />
              Rain chance: {rainChance}%
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleFavorite}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-100 transition hover:bg-white/15 active:scale-95"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Star size={18} fill={isFavorite ? '#facc15' : 'none'} stroke={isFavorite ? '#facc15' : '#f8fafc'} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-4 sm:mt-6 sm:grid-cols-2">
        <div className="rounded-xl sm:rounded-2xl border-2 border-blue-900/90 bg-slate-950/15 p-3 sm:p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1 sm:mb-2 text-slate-200">
            <Droplets size={16} className="flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">Humidity</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-100">{weather.main.humidity}%</div>
        </div>

        <div className="rounded-xl sm:rounded-2xl border-2 border-blue-900/90 bg-slate-950/15 p-3 sm:p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1 sm:mb-2 text-slate-200">
            <Wind size={16} className="flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">Wind</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-100">{weather.wind.speed} {windUnit}</div>
        </div>

        <div className="rounded-xl sm:rounded-2xl border-2 border-blue-900/90 bg-slate-950/15 p-3 sm:p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1 sm:mb-2 text-slate-200">
            <Thermometer size={16} className="flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">Pressure</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-100">{weather.main.pressure} hPa</div>
        </div>

        <div className="rounded-xl sm:rounded-2xl border-2 border-blue-900/90 bg-slate-950/15 p-3 sm:p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1 sm:mb-2 text-slate-200">
            <Sunrise size={16} className="flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">Visibility</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-100">{(weather.visibility / 1000).toFixed(1)} km</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;