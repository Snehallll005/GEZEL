import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] px-6 text-center text-white">
      <div>
        <p className="text-8xl font-black text-violet-500">404</p>

        <h1 className="mt-4 text-3xl font-black">Page not found</h1>

        <p className="mt-3 text-slate-500">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-950"
        >
          <ArrowLeft className="h-5 w-5" />
          Return home
        </Link>
      </div>
    </div>
  );
}