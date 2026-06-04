import { Card } from '../../../components/ui/Card';
import type { ApodResponse } from '../types';

type FavoritesPanelProps = {
  favorites: ApodResponse[];
  onOpenFavorite: (favorite: ApodResponse) => void;
};

export function FavoritesPanel({
  favorites,
  onOpenFavorite,
}: FavoritesPanelProps) {
  return (
    <aside className="space-y-4">
      <Card className="p-5">
        <h3 className="text-xl font-black">Favorites</h3>

        <p className="mt-1 text-sm text-slate-400">
          Saved locally in your browser.
        </p>

        <div className="mt-5 space-y-3">
          {favorites.length === 0 && (
            <p className="rounded-2xl border border-dashed border-white/10 p-5 text-sm text-slate-400">
              No favorites yet. Save a few space discoveries.
            </p>
          )}

          {favorites.map((favorite) => (
            <button
              key={favorite.date}
              onClick={() => onOpenFavorite(favorite)}
              className="group flex w-full gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-left transition hover:bg-slate-800"
            >
              {favorite.media_type === 'image' ? (
                <img
                  src={favorite.url}
                  alt={favorite.title}
                  className="h-16 w-16 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-800 text-xs text-slate-400">
                  Video
                </div>
              )}

              <div className="min-w-0">
                <p className="truncate font-bold group-hover:text-blue-300">
                  {favorite.title}
                </p>

                <p className="mt-1 text-sm text-slate-400">{favorite.date}</p>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </aside>
  );
}