import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Code2,
  Eye,
  Github,
  Heart,
  Loader2,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectById } from "../api/projectApi";

const needLabels = {
  uiUx: "UI/UX",
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  aiMl: "AI/ML",
  testing: "Testing",
  deployment: "Deployment",
  documentation: "Documentation",
  presentation: "Presentation",
};

const statusStyles = {
  Idea: "border-slate-500/20 bg-slate-500/10 text-slate-300",
  Planning: "border-blue-500/20 bg-blue-500/10 text-blue-300",
  Building:
    "border-violet-500/20 bg-violet-500/10 text-violet-300",
  Testing:
    "border-orange-500/20 bg-orange-500/10 text-orange-300",
  Completed:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
};

export default function ProjectDetails() {
  const { projectId } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [applicationSent, setApplicationSent] =
    useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProject = async () => {
      setLoading(true);
      setError("");

      try {
        const projectData = await getProjectById(projectId);

        if (isMounted) {
          setProject(projectData);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "Unable to load project.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProject();

    return () => {
      isMounted = false;
    };
  }, [projectId]);

  const activeNeeds = useMemo(() => {
    if (!project?.needMap) {
      return [];
    }

    return Object.entries(project.needMap)
      .filter(([, enabled]) => enabled)
      .map(([key]) => needLabels[key] || key);
  }, [project]);

  const handleApply = () => {
    if (!message.trim()) {
      setMessage(
        "I am interested in contributing to this project.",
      );
    }

    setApplicationSent(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-violet-400" />
          <p className="mt-4 text-slate-400">
            Loading project...
          </p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-3xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <div className="mt-8 rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">
          <h1 className="text-2xl font-black text-white">
            Project unavailable
          </h1>

          <p className="mt-3 text-red-300">
            {error || "Project not found."}
          </p>
        </div>
      </div>
    );
  }

  const ownerName =
    project.owner?.name ||
    project.owner?.username ||
    "GEZEL Builder";

  const ownerEmail = project.owner?.email || "";

  const teamProgress = Math.min(
    100,
    Math.round(
      ((project.currentTeamSize || 1) /
        (project.maxTeamSize || 4)) *
        100,
    ),
  );

  return (
    <div className="mx-auto max-w-7xl">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <section className="mt-6 overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03]">
        <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-violet-950 via-slate-950 to-cyan-950">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <Code2 className="h-40 w-40 text-violet-300" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#080b18] via-[#080b18]/50 to-transparent" />

          <div className="relative flex min-h-[280px] flex-col justify-end p-6 sm:p-10">
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-violet-500/20 bg-violet-500/15 px-4 py-2 text-xs font-bold text-violet-300 backdrop-blur">
                {project.category}
              </span>

              <span
                className={`rounded-full border px-4 py-2 text-xs font-bold backdrop-blur ${
                  statusStyles[project.status] ||
                  statusStyles.Idea
                }`}
              >
                {project.status}
              </span>

              <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                {project.difficulty}
              </span>

              {project.isHackathonProject && (
                <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-xs font-bold text-cyan-300 backdrop-blur">
                  Hackathon Project
                </span>
              )}
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>

            {project.tagline && (
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
                {project.tagline}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-wrap gap-3">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-200"
                >
                  <Github className="h-5 w-5" />
                  GitHub repository
                </a>
              )}

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition hover:bg-white/[0.08]"
                >
                  <Rocket className="h-5 w-5" />
                  Live demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
                About the project
              </p>

              <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-300">
                {project.description}
              </p>
            </div>

            {project.techStack?.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black text-white">
                  Technology stack
                </h2>

                <div className="mt-4 flex flex-wrap gap-3">
                  {project.techStack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.requiredRoles?.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black text-white">
                  Required roles
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.requiredRoles.map((role) => (
                    <div
                      key={role}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                        <Users className="h-5 w-5" />
                      </div>

                      <span className="font-semibold text-slate-200">
                        {role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.requiredSkills?.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black text-white">
                  Required skills
                </h2>

                <div className="mt-4 flex flex-wrap gap-3">
                  {project.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeNeeds.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black text-white">
                  Project needs
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {activeNeeds.map((need) => (
                    <div
                      key={need}
                      className="flex items-center gap-3 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.06] p-4"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />

                      <span className="text-sm font-semibold text-emerald-200">
                        {need}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.tags?.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black text-white">
                  Tags
                </h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 font-black text-white">
                  {ownerName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Project owner
                  </p>

                  <h3 className="mt-1 font-bold text-white">
                    {ownerName}
                  </h3>

                  {ownerEmail && (
                    <p className="mt-1 text-xs text-slate-500">
                      {ownerEmail}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">
                  Team progress
                </h3>

                <span className="text-sm font-bold text-violet-300">
                  {project.currentTeamSize || 1}/
                  {project.maxTeamSize || 4}
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  style={{
                    width: `${teamProgress}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                {Math.max(
                  0,
                  (project.maxTeamSize || 4) -
                    (project.currentTeamSize || 1),
                )}{" "}
                collaboration spots remaining.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <StatCard
                icon={Eye}
                value={project.views || 0}
                label="Views"
              />

              <StatCard
                icon={Heart}
                value={project.likedBy?.length || 0}
                label="Likes"
              />

              <StatCard
                icon={Bookmark}
                value={project.bookmarkedBy?.length || 0}
                label="Saves"
              />
            </div>

            <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-cyan-500/5 p-6">
              <div className="flex items-center gap-2 text-violet-300">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-bold">
                  Join this project
                </span>
              </div>

              {applicationSent ? (
                <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />

                  <p className="mt-3 font-bold text-emerald-200">
                    Interest recorded
                  </p>

                  <p className="mt-2 text-xs leading-5 text-emerald-300/70">
                    Collaboration request backend will connect
                    next.
                  </p>
                </div>
              ) : (
                <>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(event) =>
                      setMessage(event.target.value)
                    }
                    placeholder="Tell the owner how you can contribute..."
                    className="mt-5 w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
                  />

                  <button
                    type="button"
                    onClick={handleApply}
                    disabled={
                      project.collaborationStatus !== "Open"
                    }
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 font-bold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-5 w-5" />

                    {project.collaborationStatus === "Open"
                      ? "Apply to join"
                      : "Collaboration closed"}
                  </button>
                </>
              )}

              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                Your profile and skills will be shared with the
                project owner.
              </div>
            </div>

            {project.isHackathonProject &&
              project.hackathonName && (
                <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/[0.06] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                    Hackathon
                  </p>

                  <h3 className="mt-3 text-lg font-black text-white">
                    {project.hackathonName}
                  </h3>
                </div>
              )}
          </aside>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
      <Icon className="mx-auto h-5 w-5 text-slate-500" />
      <p className="mt-2 font-black text-white">{value}</p>
      <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-600">
        {label}
      </p>
    </div>
  );
}