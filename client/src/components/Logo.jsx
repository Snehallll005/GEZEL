import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ showText = true }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/20">
        <Sparkles className="h-5 w-5 text-white" />
      </div>

      {showText && (
        <div>
          <p className="text-xl font-black tracking-[0.18em] text-white">
            GEZEL
          </p>
          <p className="-mt-1 text-[10px] uppercase tracking-[0.22em] text-slate-500">
            Build together
          </p>
        </div>
      )}
    </Link>
  );
}