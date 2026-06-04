import { Link } from 'react-router-dom';
import { Camera, Images, Orbit } from 'lucide-react';
import { StatCard } from '../../components/ui/StatCard';

const modules = [
  {
    title: 'APOD Explorer',
    description: 'Search NASA Astronomy Picture of the Day by date.',
    href: '/apod',
    icon: Camera,
  },
  {
    title: 'APOD Gallery',
    description: 'Explore a date range of NASA images and videos.',
    href: '/gallery',
    icon: Images,
  },
  {
    title: 'Asteroid Tracker',
    description: 'Monitor near-Earth objects and risk metrics.',
    href: '/asteroids',
    icon: Orbit,
  },
];

export function DashboardPage() {
  return (
    <div>
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2563eb55,transparent_35%),radial-gradient(circle_at_top_right,#9333ea44,transparent_30%)]" />

        <div className="relative">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            NASA Mission Control
          </p>

          <h2 className="mt-4 max-w-4xl text-5xl font-black tracking-tight md:text-7xl">
            A portfolio-grade space data platform.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Built with React, TypeScript, Tailwind, React Router, NASA Open
            APIs, local persistence, dashboard metrics, and reusable components.
          </p>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <StatCard label="Modules" value="3" description="APOD, Gallery, Asteroids" />
        <StatCard label="API sources" value="2" description="APOD + NeoWs" />
        <StatCard label="Stack" value="React" description="TypeScript + Tailwind" />
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link
              key={module.href}
              to={module.href}
              className="group rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:bg-white/[0.09]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
                <Icon />
              </div>

              <h3 className="mt-5 text-2xl font-black group-hover:text-blue-300">
                {module.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                {module.description}
              </p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}