import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";

const categories = [
  "Web Development",
  "Artificial Intelligence",
  "Mobile App",
  "IoT",
  "Cyber Security",
  "Blockchain",
  "Data Science",
  "Cloud",
  "Developer Tools",
  "Social Impact",
  "Other",
];

const difficulties = ["Beginner", "Intermediate", "Advanced"];

const statuses = ["Idea", "Planning", "Building", "Testing", "Completed"];

const needOptions = [
  ["uiUx", "UI/UX"],
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["database", "Database"],
  ["aiMl", "AI/ML"],
  ["testing", "Testing"],
  ["deployment", "Deployment"],
  ["documentation", "Documentation"],
  ["presentation", "Presentation"],
];

const initialForm = {
  title: "",
  tagline: "",
  description: "",
  githubLink: "",
  liveLink: "",
  techStack: "",
  category: "Web Development",
  difficulty: "Intermediate",
  requiredRoles: "",
  requiredSkills: "",
  maxTeamSize: 4,
  status: "Idea",
  collaborationStatus: "Open",
  visibility: "Public",
  isHackathonProject: false,
  hackathonName: "",
  coverImage: "",
  tags: "",
  needMap: {
    uiUx: false,
    frontend: false,
    backend: false,
    database: false,
    aiMl: false,
    testing: false,
    deployment: false,
    documentation: false,
    presentation: false,
  },
};

const convertToArray = (value) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export default function CreateProjectModal({
  open,
  onClose,
  onCreate,
  submitting,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  const handleNeedChange = (needName) => {
    setFormData((current) => ({
      ...current,
      needMap: {
        ...current.needMap,
        [needName]: !current.needMap[needName],
      },
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (formData.title.trim().length < 3) {
      setError("Project title must contain at least 3 characters.");
      return;
    }

    if (formData.description.trim().length < 20) {
      setError("Project description must contain at least 20 characters.");
      return;
    }

    const payload = {
      title: formData.title.trim(),
      tagline: formData.tagline.trim(),
      description: formData.description.trim(),
      githubLink: formData.githubLink.trim(),
      liveLink: formData.liveLink.trim(),
      techStack: convertToArray(formData.techStack),
      category: formData.category,
      difficulty: formData.difficulty,
      requiredRoles: convertToArray(formData.requiredRoles),
      requiredSkills: convertToArray(formData.requiredSkills),
      needMap: formData.needMap,
      maxTeamSize: Number(formData.maxTeamSize),
      collaborationStatus: formData.collaborationStatus,
      status: formData.status,
      visibility: formData.visibility,
      isHackathonProject: formData.isHackathonProject,
      hackathonName: formData.isHackathonProject
        ? formData.hackathonName.trim()
        : "",
      coverImage: formData.coverImage.trim(),
      tags: convertToArray(formData.tags),
    };

    try {
      await onCreate(payload);
      setFormData(initialForm);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to create project.",
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-[#090d1b] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#090d1b]/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="text-sm font-semibold text-violet-400">
              Create something meaningful
            </p>
            <h2 className="mt-1 text-2xl font-black text-white">
              New project
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <FormField
              label="Project title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="AI Project Mentor"
              required
            />

            <FormField
              label="Tagline"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="Analyze, improve and showcase repositories"
            />

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Description
              </label>

              <textarea
                name="description"
                required
                minLength={20}
                maxLength={3000}
                rows={5}
                value={formData.description}
                onChange={handleChange}
                placeholder="Explain the problem, solution and project goals..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            <SelectField
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              options={categories}
            />

            <SelectField
              label="Difficulty"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              options={difficulties}
            />

            <SelectField
              label="Project status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={statuses}
            />

            <SelectField
              label="Collaboration status"
              name="collaborationStatus"
              value={formData.collaborationStatus}
              onChange={handleChange}
              options={["Open", "Paused", "Closed"]}
            />

            <FormField
              label="Tech stack"
              name="techStack"
              value={formData.techStack}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
            />

            <FormField
              label="Required skills"
              name="requiredSkills"
              value={formData.requiredSkills}
              onChange={handleChange}
              placeholder="React, API Integration, UI Design"
            />

            <FormField
              label="Required roles"
              name="requiredRoles"
              value={formData.requiredRoles}
              onChange={handleChange}
              placeholder="Frontend Developer, UI/UX Designer"
            />

            <FormField
              label="Tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="student, productivity, open-source"
            />

            <FormField
              label="GitHub link"
              name="githubLink"
              type="url"
              value={formData.githubLink}
              onChange={handleChange}
              placeholder="https://github.com/..."
            />

            <FormField
              label="Live link"
              name="liveLink"
              type="url"
              value={formData.liveLink}
              onChange={handleChange}
              placeholder="https://your-project.com"
            />

            <FormField
              label="Cover image URL"
              name="coverImage"
              type="url"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://..."
            />

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Maximum team size
              </label>

              <input
                type="number"
                name="maxTeamSize"
                min={1}
                max={20}
                value={formData.maxTeamSize}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            <SelectField
              label="Visibility"
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              options={["Public", "Private"]}
            />

            <div className="md:col-span-2">
              <p className="mb-3 text-sm font-medium text-slate-300">
                Project needs
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {needOptions.map(([needName, label]) => (
                  <button
                    key={needName}
                    type="button"
                    onClick={() => handleNeedChange(needName)}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      formData.needMap[needName]
                        ? "border-violet-500 bg-violet-500/15 text-violet-300"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.06]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <input
                  type="checkbox"
                  name="isHackathonProject"
                  checked={formData.isHackathonProject}
                  onChange={handleChange}
                  className="h-4 w-4 accent-violet-500"
                />

                <span>
                  <span className="block text-sm font-semibold text-white">
                    Hackathon project
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Enable this when the project belongs to a hackathon.
                  </span>
                </span>
              </label>
            </div>

            {formData.isHackathonProject && (
              <div className="md:col-span-2">
                <FormField
                  label="Hackathon name"
                  name="hackathonName"
                  value={formData.hackathonName}
                  onChange={handleChange}
                  placeholder="Hacksagon 2026"
                />
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-slate-300 transition hover:bg-white/[0.05]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3 font-bold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus className="h-5 w-5" />
              {submitting ? "Creating..." : "Create project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
      />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-white/10 bg-[#0e1324] px-4 py-3.5 text-white outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}