import type { AsteroidViewModel } from '../utils';
import { getRiskLabel } from '../utils';

type AsteroidTableProps = {
  asteroids: AsteroidViewModel[];
};

export function AsteroidTable({ asteroids }: AsteroidTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] text-left">
          <thead className="border-b border-white/10 bg-white/[0.04] text-sm text-slate-400">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Risk</th>
              <th className="px-5 py-4">Diameter</th>
              <th className="px-5 py-4">Speed</th>
              <th className="px-5 py-4">Miss Distance</th>
            </tr>
          </thead>

          <tbody>
            {asteroids.map((asteroid) => {
              const risk = getRiskLabel(asteroid);

              return (
                <tr
                  key={asteroid.id}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <td className="px-5 py-4 font-bold">{asteroid.name}</td>
                  <td className="px-5 py-4 text-slate-300">{asteroid.date}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-black ${
                        risk === 'Hazardous'
                          ? 'bg-red-400 text-red-950'
                          : risk === 'Watch'
                            ? 'bg-yellow-300 text-yellow-950'
                            : 'bg-emerald-300 text-emerald-950'
                      }`}
                    >
                      {risk}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    {Math.round(asteroid.estimatedDiameterMeters)} m
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    {Math.round(asteroid.speedKph).toLocaleString()} kph
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    {Math.round(asteroid.missDistanceKm).toLocaleString()} km
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}