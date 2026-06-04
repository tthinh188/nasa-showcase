import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { getAsteroidFeed } from '../services/asteroidApi';
import { AsteroidSummaryCards } from '../components/AsteroidSummaryCards';
import { AsteroidTable } from '../components/AsteroidTable';
import { flattenAsteroids } from '../utils';
import { Button } from '../../../components/ui/Button';

function getDateDaysFromNow(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function AsteroidTrackerPage() {
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(getDateDaysFromNow(7));
  const [isLoading, setIsLoading] = useState(false);
  const [hazardOnly, setHazardOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'speed' | 'distance' | 'size'>(
    'date'
  );
  const [asteroids, setAsteroids] = useState<ReturnType<typeof flattenAsteroids>>(
    []
  );

  useEffect(() => {
    loadAsteroids(false);
  }, []);
  const filteredAsteroids = useMemo(() => {
    const filtered = hazardOnly
      ? asteroids.filter((asteroid) => asteroid.isHazardous)
      : asteroids;

    return [...filtered].sort((a, b) => {
      if (sortBy === 'speed') return b.speedKph - a.speedKph;
      if (sortBy === 'distance') return a.missDistanceKm - b.missDistanceKm;
      if (sortBy === 'size') {
        return b.estimatedDiameterMeters - a.estimatedDiameterMeters;
      }

      return a.date.localeCompare(b.date);
    });
  }, [asteroids, hazardOnly, sortBy]);

  async function loadAsteroids(showToast = true) {
    setIsLoading(true);

    try {
      const response = await getAsteroidFeed(startDate, endDate);
      const viewModels = flattenAsteroids(response);

      setAsteroids(viewModels);

      if (showToast) {
        toast.success('Asteroid feed loaded');
      }
    } catch {
      toast.error('Failed to load asteroid feed');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
          Asteroid Tracker
        </p>

        <h2 className="mt-3 text-4xl font-black md:text-6xl">
          Monitor near-Earth objects.
        </h2>

        <p className="mt-4 max-w-3xl text-slate-400">
          Track NASA near-Earth asteroid data, calculate risk summaries, and
          compare speed, size, and miss distance.
        </p>
      </div>

      <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.06] p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto_auto]">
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
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as 'date' | 'speed' | 'distance' | 'size')
            }
            className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-white outline-none"
          >
            <option value="date">Sort by date</option>
            <option value="speed">Sort by speed</option>
            <option value="distance">Sort by closest</option>
            <option value="size">Sort by size</option>
          </select>

          <label className="flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold">
            <input
              type="checkbox"
              checked={hazardOnly}
              onChange={(event) => setHazardOnly(event.target.checked)}
            />
            Hazard only
          </label>

          <Button
            variant="primary"
            onClick={() => loadAsteroids()}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Load'}
          </Button>
        </div>
      </section>

      <div className="mt-8">
        <AsteroidSummaryCards asteroids={filteredAsteroids} />
      </div>

      <div className="mt-8">
        <AsteroidTable asteroids={filteredAsteroids} />
      </div>
    </div>
  );
}