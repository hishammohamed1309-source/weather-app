export default function Favorites({
  favorites,
  onSelectCity,
  onRemoveCity,
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          ⭐ Favorite Cities
        </h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No favorite cities yet. Add one using the
          star button.
        </p>
      ) : (
        <div className="space-y-3">
          {favorites.map((city) => (
            <div
              key={`${city.latitude}-${city.longitude}`}
              className="flex items-center gap-2"
            >
              <button
                onClick={() => onSelectCity(city)}
                className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <p className="truncate font-semibold text-slate-800 dark:text-white">
                  {city.name}
                </p>

                <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                  {city.country}
                </p>
              </button>

              <button
                onClick={() => onRemoveCity(city)}
                aria-label={`Remove ${city.name}`}
                title="Remove from favorites"
                className="rounded-xl px-3 py-3 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}