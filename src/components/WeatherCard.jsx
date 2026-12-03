import { getWeatherInfo } from "../utils/weatherCode";

export default function WeatherCard({
  weather,
  onAddFavorite,
  isFavorite,
}) {
  if (!weather) {
    return null;
  }

  const weatherInfo = getWeatherInfo(
    weather.weatherCode
  );

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-blue-900/20 sm:p-10">
      {/* Background decoration */}
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-100">
            CURRENT WEATHER
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            {weather.name}
          </h2>

          <p className="mt-1 text-blue-100">
            {weather.country}
          </p>
        </div>

        <button
          onClick={() => onAddFavorite(weather)}
          disabled={isFavorite}
          aria-label="Add to favorites"
          title={
            isFavorite
              ? "Already in favorites"
              : "Add to favorites"
          }
          className="rounded-xl bg-white/15 p-3 text-xl transition hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-6xl font-bold tracking-tight sm:text-7xl">
            {Math.round(weather.temperature)}°
          </p>

          <p className="mt-3 text-lg text-blue-100">
            {weatherInfo.description}
          </p>
        </div>

        <span
          className="text-6xl sm:text-8xl"
          role="img"
          aria-label={weatherInfo.description}
        >
          {weatherInfo.emoji}
        </span>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-blue-100">
            Humidity
          </p>

          <p className="mt-2 text-2xl font-bold">
            {weather.humidity}%
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-blue-100">
            Wind speed
          </p>

          <p className="mt-2 text-2xl font-bold">
            {weather.windSpeed}{" "}
            <span className="text-sm font-normal">
              km/h
            </span>
          </p>
        </div>

        <div className="col-span-2 rounded-2xl bg-white/10 p-4 sm:col-span-1">
          <p className="text-sm text-blue-100">
            Temperature
          </p>

          <p className="mt-2 text-2xl font-bold">
            {weather.temperature}°C
          </p>
        </div>
      </div>
    </section>
  );
}