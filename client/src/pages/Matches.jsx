import { Sparkles, Users } from "lucide-react";

export default function Matches() {
  return (
    <div className="mx-auto max-w-7xl">
      <header>
        <p className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
          <Sparkles className="h-4 w-4" />
          Matching engine
        </p>

        <h1 className="mt-2 text-3xl font-black">Smart Matches</h1>

        <p className="mt-2 text-slate-400">
          Discover developers and projects aligned with your skills.
        </p>
      </header>

      <div className="mt-10 flex min-h-[500px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
          <Users className="h-10 w-10" />
        </div>

        <h2 className="mt-6 text-2xl font-black">
          Matching UI integration next
        </h2>

        <p className="mt-3 max-w-lg leading-7 text-slate-500">
          Match score cards, shared skills, missing skills and collaboration
          actions will appear here.
        </p>
      </div>
    </div>
  );
}