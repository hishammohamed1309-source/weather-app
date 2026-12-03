import { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Favorites from "./components/Favorites";

import useFavoritesStore from "./store/useFavoritesStore";
import { useTheme } from "./context/ThemeContext";

import { getWeather } from "./utils/weather";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const favorites = useFavoritesStore(
    (state) => state.favorites
  );

  const addFavorite = useFavoritesStore(
    (state) => state.addFavorite
  );

  const removeFavorite = useFavoritesStore(
    (state) => state.removeFavorite
  );

  const { darkMode, toggleTheme } = useTheme();

  // Fetch weather for a city
  const searchWeather = async (cityName) => {
    setLoading(true);
    setError("");

    try {
      const data = await getWeather(cityName);

      setWeather(data);
      setCity(data.name);
    } catch (err) {
      setError(
        err.message === "City not found"
          ? "City not found. Please try another city."
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load Cairo on first render
  useEffect(() => {
    searchWeather("Cairo");
  }, []);

  // Search a favorite city
  const handleSelectCity = (selectedCity) => {
    searchWeather(selectedCity.name);
  };

  // Check if current city is already favorite
  const isFavorite = weather
    ? favorites.some(
        (item) =>
          item.latitude === weather.latitude &&
          item.longitude === weather.longitude
      )
    : false;

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800 transition-colors dark:bg-weather-dark dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Weather<span className="text-blue-500">ly</span>
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your daily weather companion
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            city={city}
            setCity={setCity}
            onSearch={searchWeather}
            loading={loading}
          />
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            {loading ? (
              <div className="flex min-h-80 items-center justify-center rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

                  <p className="font-medium text-slate-500 dark:text-slate-400">
                    Loading weather...
                  </p>
                </div>
              </div>
            ) : error ? (
              <div
                role="alert"
                className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
              >
                <p className="font-semibold">
                  {error}
                </p>
              </div>
            ) : weather ? (
              <WeatherCard
                weather={weather}
                onAddFavorite={addFavorite}
                isFavorite={isFavorite}
              />
            ) : null}
          </div>

          {/* Favorites */}
          <aside className="min-w-0">
            <Favorites
              favorites={favorites}
              onSelectCity={handleSelectCity}
              onRemoveCity={removeFavorite}
            />
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">
          Weather data provided by Open-Meteo
        </footer>
      </div>
    </main>
  );
}