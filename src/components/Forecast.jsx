import { getWeatherIcon } from '../services/weatherService';

const Forecast = ({ forecast, onClick }) => {
  if (!forecast || !forecast.list) return null;

  // Get unique days (every 8th item = next day)
  const dailyForecast = forecast.list.filter((_, index) => index % 8 === 0).slice(0, 5);

  const content = (
    <div className="bg-white/15 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 mt-3 sm:mt-4 border border-white/40 shadow-[0_20px_60px_-20px_rgba(135,206,235,0.6)]">
      <h3 className="text-sky-950 text-base sm:text-lg font-bold mb-3 sm:mb-4 text-center">
        5-Day Forecast
      </h3>
      
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-2 sm:grid-cols-3 xl:grid-cols-5">
        {dailyForecast.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          
          return (
            <div key={index} className="rounded-2xl sm:rounded-3xl bg-white/15 p-3 sm:p-4 text-center text-sky-950 transition-all duration-200 border border-transparent hover:border-sky-900 hover:bg-white/25 active:bg-white/30 min-h-[120px] sm:min-h-auto flex flex-col justify-center">
              <div className="text-xs sm:text-sm font-bold mb-1 sm:mb-2 text-sky-900">{dayName}</div>
              <div className="text-xl sm:text-2xl mb-1">{getWeatherIcon(day.weather[0].icon)}</div>
              <div className="text-sm sm:text-base font-bold text-sky-950">{Math.round(day.main.temp)}°C</div>
              <div className="text-xs text-sky-700 capitalize line-clamp-1">{day.weather[0].description}</div>
            </div>
          );
        })}
      </div>
      {onClick ? (
        <div className="mt-3 sm:mt-4 text-center text-sky-900 text-xs sm:text-sm font-semibold">
          Tap to view weather graph
        </div>
      ) : null}
    </div>
  );

  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-3xl border border-transparent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    >
      {content}
    </button>
  ) : (
    content
  );
};

export default Forecast;