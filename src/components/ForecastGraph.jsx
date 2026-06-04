import { getWeatherIcon } from '../services/weatherService';

const ForecastGraph = ({ forecast, weather, units }) => {
  if (!forecast || !forecast.list) return null;

  const dailyForecast = forecast.list.filter((_, index) => index % 8 === 0).slice(0, 5);
  const temperatures = dailyForecast.map((day) => Math.round(day.main.temp));
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);
  const tempRange = Math.max(maxTemp - minTemp, 1);

  const windSpeeds = dailyForecast.map((day) => {
    if (units === 'imperial') {
      return Math.round(day.wind.speed * 2.237); // m/s to mph
    }
    return Math.round(day.wind.speed * 3.6); // m/s to km/h
  });

  const pointPositions = (values, min, range) =>
    values.map((value, index) => {
      const x = 10 + index * 20;
      const y = 90 - ((value - min) / range) * 70;
      return { x, y };
    });

  const tempPoints = pointPositions(temperatures, minTemp, tempRange);
  const lineString = (points) => points.map((point) => `${point.x},${point.y}`).join(' ');

  const labelForDay = (date, index) => {
    if (index === 0) return 'Yesterday';
    if (index === 1) return 'Today';
    if (index === 2) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="mt-4 text-slate-100 w-full">
      <div className="grid grid-cols-5 gap-0 text-center text-slate-200 text-[9px] sm:text-[10px] font-semibold mb-3">
        {dailyForecast.map((day, index) => {
          const date = new Date(day.dt * 1000);
          return (
            <div key={index} className="whitespace-nowrap px-1">
              {labelForDay(date, index)}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-5 gap-0 text-center text-slate-100 text-lg sm:text-xl mb-6">
        {dailyForecast.map((day, index) => (
          <div key={index}>{getWeatherIcon(day.weather[0].icon)}</div>
        ))}
      </div>

      <div className="w-full mb-6">
        <div className="mb-2 text-slate-400 text-[10px] uppercase tracking-[0.3em] px-0">
          Temperature ({units === 'imperial' ? '°F' : '°C'})
        </div>
        <div className="relative h-[240px] sm:h-[320px] w-full">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="0.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={lineString(tempPoints)}
            />
            {tempPoints.map((point, index) => (
              <g key={index}>
                <circle cx={point.x} cy={point.y} r="2.2" fill="#0f172a" stroke="#f8fafc" strokeWidth="0.9" />
                <text x={point.x} y={point.y - 6} fontSize="4" textAnchor="middle" fill="#f8fafc">
                  {temperatures[index]}°
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-0 text-center text-[10px] text-slate-400 mb-6">
        {temperatures.map((temp, index) => (
          <div key={index}>{temp}{units === 'imperial' ? '°F' : '°C'}</div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-0 text-center text-slate-200 text-sm">
        {windSpeeds.map((speed, index) => (
          <div key={index} className="py-4">
            <div className="text-slate-400 uppercase text-[10px] tracking-[0.2em] mb-2">Wind</div>
            <div className="text-lg font-semibold">
              {speed} {units === 'imperial' ? 'mph' : 'km/h'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastGraph;
