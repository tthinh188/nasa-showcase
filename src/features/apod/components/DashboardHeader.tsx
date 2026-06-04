type DashboardHeaderProps = {
  favoritesCount: number;
};

export function DashboardHeader({ favoritesCount }: DashboardHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2563eb55,transparent_35%),radial-gradient(circle_at_top_right,#9333ea44,transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
              NASA Space Data Dashboard
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
              Explore the universe one image at a time.
            </h1>

            <p className="mt-4 max-w-2xl text-slate-300">
              Search NASA’s Astronomy Picture of the Day, discover random space
              imagery, and save your favorite discoveries.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
            <p className="text-sm text-slate-300">Saved favorites</p>
            <p className="text-4xl font-black">{favoritesCount}</p>
          </div>
        </div>
      </div>
    </section>
  );
}