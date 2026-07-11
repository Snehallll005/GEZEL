export default function ProjectCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
      <div className="h-44 animate-pulse bg-white/[0.05]" />

      <div className="p-6">
        <div className="h-3 w-24 animate-pulse rounded bg-white/[0.08]" />
        <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-white/[0.08]" />
        <div className="mt-4 h-4 w-full animate-pulse rounded bg-white/[0.06]" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-white/[0.06]" />

        <div className="mt-6 flex gap-2">
          <div className="h-7 w-16 animate-pulse rounded-lg bg-white/[0.06]" />
          <div className="h-7 w-20 animate-pulse rounded-lg bg-white/[0.06]" />
          <div className="h-7 w-14 animate-pulse rounded-lg bg-white/[0.06]" />
        </div>

        <div className="mt-8 h-12 animate-pulse rounded-xl bg-white/[0.08]" />
      </div>
    </div>
  );
}