import { useEffect, useMemo, useState } from 'react';
import { Images } from 'lucide-react';
import { toast } from 'sonner';
import { getApodRange } from '../services/apodApi';
import type { ApodResponse } from '../types';
import { StatCard } from '../../../components/ui/StatCard';
import { Button } from '../../../components/ui/Button';

function getDateDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
}

export function ApodGalleryPage() {
  const [startDate, setStartDate] = useState(getDateDaysAgo(7));
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<ApodResponse[]>([]);
  const [mediaType, setMediaType] = useState<'all' | 'image' | 'video'>('all');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadGallery(false);
  }, []);
  
  const filteredItems = useMemo(() => {
    if (mediaType === 'all') return items;

    return items.filter((item) => item.media_type === mediaType);
  }, [items, mediaType]);

  async function loadGallery(showToast = true) {
  setIsLoading(true);

  try {
    const data = await getApodRange(startDate, endDate);
    setItems(data.reverse());

    if (showToast) {
      toast.success('Gallery loaded');
    }
  } catch {
    toast.error('Failed to load APOD gallery');
  } finally {
    setIsLoading(false);
  }
}

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            APOD Gallery
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Explore space history by date range.
          </h2>
        </div>

        <StatCard
          label="Loaded items"
          value={filteredItems.length}
          description="Filtered APOD results"
          icon={<Images />}
        />
      </div>

      <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.06] p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]">
          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-white outline-none"
          />

          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-white outline-none"
          />

          <select
            value={mediaType}
            onChange={(event) =>
              setMediaType(event.target.value as 'all' | 'image' | 'video')
            }
            className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-white outline-none"
          >
            <option value="all">All</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
          </select>

          <Button variant="primary" onClick={() => loadGallery()} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Load'}
          </Button>
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.date}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]"
          >
            {item.media_type === 'image' ? (
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                className="h-64 w-full object-cover"
              />
            ) : (
              <div className="flex h-64 items-center justify-center bg-slate-900 text-slate-400">
                Video APOD
              </div>
            )}

            <div className="p-5">
              <p className="text-sm text-blue-300">{item.date}</p>
              <h3 className="mt-2 line-clamp-2 text-xl font-black">
                {item.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                {item.explanation}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}