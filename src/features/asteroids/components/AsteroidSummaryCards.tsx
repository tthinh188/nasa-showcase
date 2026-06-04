import { AlertTriangle, Gauge, Orbit, Ruler } from 'lucide-react';
import type { AsteroidViewModel } from '../utils';
import { getAsteroidSummary } from '../utils';
import { StatCard } from '../../../components/ui/StatCard';

type AsteroidSummaryCardsProps = {
  asteroids: AsteroidViewModel[];
};

export function AsteroidSummaryCards({ asteroids }: AsteroidSummaryCardsProps) {
  const summary = getAsteroidSummary(asteroids);

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total objects"
        value={summary.total}
        description="Near-Earth objects in range"
        icon={<Orbit />}
      />

      <StatCard
        label="Hazardous"
        value={summary.hazardousCount}
        description="Flagged by NASA data"
        icon={<AlertTriangle />}
      />

      <StatCard
        label="Fastest"
        value={
          summary.fastest
            ? `${Math.round(summary.fastest.speedKph).toLocaleString()} kph`
            : '—'
        }
        description={summary.fastest?.name}
        icon={<Gauge />}
      />

      <StatCard
        label="Largest"
        value={
          summary.largest
            ? `${Math.round(summary.largest.estimatedDiameterMeters)} m`
            : '—'
        }
        description={summary.largest?.name}
        icon={<Ruler />}
      />
    </section>
  );
}