import { Camera, Gauge, Images, Orbit } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  {
    label: 'Overview',
    href: '/',
    icon: Gauge,
  },
  {
    label: 'APOD',
    href: '/apod',
    icon: Camera,
  },
  {
    label: 'Gallery',
    href: '/gallery',
    icon: Images,
  },
  {
    label: 'Asteroids',
    href: '/asteroids',
    icon: Orbit,
  },
];

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-white/10 bg-slate-950/80 p-5 backdrop-blur lg:block">
      <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
          NASA
        </p>

        <h1 className="mt-2 text-2xl font-black">Mission Control</h1>

        <p className="mt-2 text-sm text-slate-400">
          Space data dashboard built with NASA Open APIs.
        </p>
      </div>

      <nav className="mt-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition ${
                  isActive
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={20} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}