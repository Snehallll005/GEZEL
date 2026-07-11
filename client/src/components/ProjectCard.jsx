import {
  ArrowUpRight,
  Bookmark,
  Code2,
  Eye,
  Github,
  Heart,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const difficultyStyles = {
  Beginner:
    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Intermediate:
    "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Advanced:
    "bg-red-500/10 text-red-300 border-red-500/20",
};

const statusStyles = {
  Idea: "bg-slate-500/10 text-slate-300",
  Planning: "bg-blue-500/10 text-blue-300",
  Building: "bg-violet-500/10 text-violet-300",
  Testing: "bg-orange-500/10 text-orange-300",
  Completed: "bg-emerald-500/10 text-emerald-300",
};

export default function ProjectCard({ project }) {
  const navigate = useNavigate();

  const {
    _id,
    title,
    tagline,
    description,
    techStack = [],
    requiredRoles = [],
    difficulty = "Intermediate",
    status = "Idea",
    category = "Other",
    collaborationStatus = "Open",
    currentTeamSize = 1,
    maxTeamSize = 4,
    githubLink,
    liveLink,
    likedBy = [],
    bookmarkedBy = [],
    views = 0,
    applicationCount = 0,
  } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.05]">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-violet-950 via-slate-950 to-cyan-950">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-violet-300">
              <Code2 className="h-10 w-10" />
            </div>
          </div>
        )}

        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              difficultyStyles[difficulty] ||
              difficultyStyles.Intermediate
            }`}
          >
            {difficulty}
          </span>
        </div>

        <div className="absolute right-4 top-4">
          <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {collaborationStatus}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
              {category}
            </p>

            <h2 className="mt-2 text-xl font-black text-white">
              {title}
            </h2>
          </div>

          <span
            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
              statusStyles[status] || statusStyles.Idea
            }`}
          >
            {status}
          </span>
        </div>

        {tagline && (
          <p className="mt-3 text-sm font-medium text-slate-300">
            {tagline}
          </p>
        )}

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techStack.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
            >
              {technology}
            </span>
          ))}

          {techStack.length > 4 && (
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-500">
              +{techStack.length - 4}
            </span>
          )}
        </div>

        {requiredRoles.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Looking for
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              {requiredRoles.slice(0, 3).map((role) => (
                <span
                  key={role}
                  className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-xs text-violet-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                {currentTeamSize}/{maxTeamSize}
              </span>

              <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                {views}
              </span>

              <span className="flex items-center gap-1.5">
                <Heart className="h-4 w-4" />
                {likedBy.length}
              </span>

              <span className="flex items-center gap-1.5">
                <Bookmark className="h-4 w-4" />
                {bookmarkedBy.length}
              </span>
            </div>

            <span>{applicationCount} applied</span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(`/projects/${_id}`)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-400"
            >
              View project
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Open GitHub repository"
              >
                <Github className="h-5 w-5" />
              </a>
            )}

            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Open live project"
              >
                <ArrowUpRight className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}