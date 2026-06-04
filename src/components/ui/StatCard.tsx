import type { ReactNode } from 'react';

type StatCardProps = {
  label: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
};

export function StatCard({ label, value, description, icon }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black">{value}</p>

          {description && (
            <p className="mt-2 text-sm text-slate-400">{description}</p>
          )}
        </div>

        {icon && (
          <div className="rounded-2xl bg-white/10 p-3 text-blue-300">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}