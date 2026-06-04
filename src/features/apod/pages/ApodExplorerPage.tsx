import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ApodCard } from '../components/ApodCard';
import { ApodSkeleton } from '../components/ApodSkeleton';
import { ErrorMessage } from '../components/ErrorMessage';
import { FavoritesPanel } from '../components/FavoritesPanel';
import { ImageModal } from '../components/ImageModal';
import { SearchControls } from '../components/SearchControls';
import { getApod, getRandomApods } from '../services/apodApi';
import type { ApodResponse } from '../types';

const FAVORITES_STORAGE_KEY = 'nasa-apod-favorites';

export function ApodExplorerPage() {
  const [apod, setApod] = useState<ApodResponse | null>(null);
  const [favorites, setFavorites] = useState<ApodResponse[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isImageOpen, setIsImageOpen] = useState(false);

  const maxDate = new Date().toISOString().split('T')[0];

  const isFavorite = useMemo(() => {
    if (!apod) return false;

    return favorites.some((favorite) => favorite.date === apod.date);
  }, [apod, favorites]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);

    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch {
        localStorage.removeItem(FAVORITES_STORAGE_KEY);
      }
    }

    loadTodayApod();
  }, []);

  function saveFavorites(nextFavorites: ApodResponse[]) {
    setFavorites(nextFavorites);

    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(nextFavorites)
    );
  }

  async function loadTodayApod() {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await getApod();

      setApod(data);
      setSelectedDate(data.date);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Something went wrong'
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function loadApodByDate() {
    if (!selectedDate) return;

    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await getApod(selectedDate);

      setApod(data);
      toast.success(`Loaded APOD for ${selectedDate}`);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Something went wrong'
      );
      toast.error('Failed to load APOD');
    } finally {
      setIsLoading(false);
    }
  }

  async function loadRandomApod() {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const [data] = await getRandomApods(1);

      setApod(data);
      setSelectedDate(data.date);
      toast.success('Random APOD loaded');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Something went wrong'
      );
      toast.error('Failed to load random APOD');
    } finally {
      setIsLoading(false);
    }
  }

  function toggleFavorite() {
    if (!apod) return;

    if (isFavorite) {
      saveFavorites(
        favorites.filter((favorite) => favorite.date !== apod.date)
      );

      toast.success('Removed from favorites');
      return;
    }

    saveFavorites([apod, ...favorites]);
    toast.success('Saved to favorites');
  }

  function openFavorite(favorite: ApodResponse) {
    setApod(favorite);
    setSelectedDate(favorite.date);
    setErrorMessage('');
    setIsImageOpen(false);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            APOD Explorer
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Astronomy Picture of the Day.
          </h2>

          <p className="mt-4 max-w-3xl text-slate-400">
            Search NASA’s daily astronomy image, discover random entries, and
            save your favorite space discoveries.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
          <p className="text-sm text-slate-400">Saved favorites</p>
          <p className="mt-2 text-4xl font-black">{favorites.length}</p>
        </div>
      </div>

      <section className="mt-8 grid gap-8 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <SearchControls
            selectedDate={selectedDate}
            maxDate={maxDate}
            isLoading={isLoading}
            onDateChange={setSelectedDate}
            onSearchDate={loadApodByDate}
            onRandom={loadRandomApod}
            onToday={loadTodayApod}
          />

          {isLoading && <ApodSkeleton />}

          {errorMessage && <ErrorMessage message={errorMessage} />}

          {!isLoading && !errorMessage && apod && (
            <ApodCard
              apod={apod}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onOpenImage={() => setIsImageOpen(true)}
            />
          )}
        </div>

        <FavoritesPanel favorites={favorites} onOpenFavorite={openFavorite} />
      </section>

      {isImageOpen && apod && (
        <ImageModal apod={apod} onClose={() => setIsImageOpen(false)} />
      )}
    </div>
  );
}