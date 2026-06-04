import { getWeatherIcon } from '../services/weatherService';

const HourlyForecast = ({ forecast, weather }) => {
  if (!forecast || !forecast.list) return null;

  const hourlyData = forecast.list.slice(0, 8);

  return (
    <div className="mt-3 sm:mt-4 text-slate-100 w-full">
      <div className="mb-2 text-slate-400 text-xs uppercase tracking-[0.3em]">
        Hourly Breakdown
      </div>

      <div className="w-full overflow-x-auto -mx-3 sm:mx-0">
        <div className="flex gap-2 pb-2 px-3 sm:px-0">
          {hourlyData.map((hour, index) => {
            const date = new Date(hour.dt * 1000);
            const timeStr = date.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
            });

            return (
              <div
                key={index}
                className="flex-shrink-0 rounded-2xl sm:rounded-3xl bg-white/10 border border-white/20 p-3 sm:p-4 text-center min-w-[108px] sm:min-w-[120px] hover:bg-white/20 active:bg-white/30 transition-all duration-200"
              >
                <div className="text-xs text-slate-300 mb-1 sm:mb-2">{timeStr}</div>
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{getWeatherIcon(hour.weather[0].icon)}</div>
                <div className="text-base sm:text-lg font-semibold text-white mb-1">
                  {Math.round(hour.main.temp)}°
                </div>
                <div className="text-xs text-slate-400 capitalize">
                  {hour.weather[0].main}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
