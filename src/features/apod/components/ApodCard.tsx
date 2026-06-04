import type { ApodResponse } from '../types';
import { ApodMedia } from './ApodMedia';

type ApodCardProps = {
  apod: ApodResponse;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onOpenImage: () => void;
};

export function ApodCard({
  apod,
  isFavorite,
  onToggleFavorite,
  onOpenImage,
}: ApodCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30">
      <div className="p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
              {apod.date}
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
              {apod.title}
            </h2>
          </div>

          <button
            onClick={onToggleFavorite}
            className={`rounded-full px-5 py-3 text-sm font-bold transition ${
              isFavorite
                ? 'bg-yellow-400 text-slate-950 hover:bg-yellow-300'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isFavorite ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>

      <ApodMedia apod={apod} onImageClick={onOpenImage} />

      <div className="space-y-4 p-6 md:p-8">
        <p className="text-lg leading-8 text-slate-200">{apod.explanation}</p>

        {apod.copyright && (
          <p className="text-sm text-slate-400">Credit: {apod.copyright}</p>
        )}
      </div>
    </article>
  );
}