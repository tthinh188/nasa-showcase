export function ApodSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]">
      <div className="space-y-4 p-8">
        <div className="h-4 w-40 rounded bg-white/10" />
        <div className="h-12 w-3/4 rounded bg-white/10" />
      </div>

      <div className="h-[460px] bg-white/10" />

      <div className="space-y-3 p-8">
        <div className="h-4 rounded bg-white/10" />
        <div className="h-4 rounded bg-white/10" />
        <div className="h-4 w-2/3 rounded bg-white/10" />
      </div>
    </div>
  );
}