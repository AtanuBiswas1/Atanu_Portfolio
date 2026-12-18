"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Lock,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { PortfolioData, ProjectCategory } from "@/data/portfolio";

type AdminTab =
  | "identity"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "posts";

const TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "identity", label: "Identity & Bio" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "posts", label: "Writing / Blogs" },
];

const inputClass =
  "w-full border border-structure bg-void px-3 py-2 text-xs text-signal placeholder:text-muted/50 focus:border-indicator focus:outline-none";

const labelClass =
  "mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted";

interface AdminEditorClientProps {
  initialData: PortfolioData;
}

/** Database-free visual editor backed by GitHub commits (prod) or local JSON (dev). */
export function AdminEditorClient({ initialData }: AdminEditorClientProps) {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [activeTab, setActiveTab] = useState<AdminTab>("identity");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  async function handleSave() {
    if (!password.trim()) {
      setStatus({
        type: "err",
        text: "Enter your ADMIN_PASSWORD before saving.",
      });
      return;
    }

    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, data }),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus({
          type: "err",
          text: json.error || "Failed to save changes.",
        });
      } else {
        setStatus({
          type: "ok",
          text: json.message || "Saved successfully.",
        });
      }
    } catch {
      setStatus({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  function handleExportJson() {
    const blob = new Blob([`${JSON.stringify(data, null, 2)}\n`], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <header className="relative col-span-1 flex flex-wrap items-center justify-between gap-4 bg-chassis px-5 py-5 pl-6 sm:px-8 sm:pl-9 md:col-span-12">
        <span
          className="absolute inset-y-0 left-0 w-1 bg-indicator"
          aria-hidden="true"
        />
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-structure bg-void px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-indicator hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-indicator" />
            Portfolio
          </Link>
          <div>
            <h1 className="font-sans text-lg font-black uppercase tracking-tight text-signal sm:text-xl">
              Admin Editor
            </h1>
            <p className="text-[11px] text-muted">
              Zero-DB CMS · Publishes via GitHub commit on Vercel or local JSON in dev
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex items-center">
            <Lock className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-indicator" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              aria-label="Admin password"
              className="w-44 border border-structure bg-void py-2 pl-8 pr-3 text-xs text-signal placeholder:text-muted/60 focus:border-indicator focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-structure bg-void px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-signal hover:text-signal"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-indicator bg-indicator px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-void transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save & Publish"}
          </button>
        </div>
      </header>

      {status && (
        <div
          className={`col-span-1 px-6 py-3 text-xs md:col-span-12 ${
            status.type === "ok"
              ? "bg-[#112217] text-green-400"
              : "bg-[#261212] text-red-400"
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="col-span-1 flex flex-wrap gap-2 bg-void px-6 py-4 sm:px-8 md:col-span-12">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer border px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors ${
              activeTab === tab.id
                ? "border-indicator bg-indicator text-void"
                : "border-structure bg-chassis text-muted hover:border-indicator hover:text-signal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="col-span-1 bg-void p-6 sm:p-8 md:col-span-12">
        {activeTab === "identity" && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Name</label>
              <input
                className={inputClass}
                value={data.identity.name}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, name: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Role Eyebrow</label>
              <input
                className={inputClass}
                value={data.identity.roleLine}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, roleLine: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Availability Badge</label>
              <input
                className={inputClass}
                value={data.identity.availability}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, availability: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Last Updated Label</label>
              <input
                className={inputClass}
                value={data.identity.lastUpdated}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, lastUpdated: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                className={inputClass}
                value={data.identity.location}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, location: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Relocation Note</label>
              <input
                className={inputClass}
                value={data.identity.relocationNote}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: {
                      ...data.identity,
                      relocationNote: e.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>
                3-Line Hero Headline (comma-separated)
              </label>
              <input
                className={inputClass}
                value={data.identity.headlineLines.join(", ")}
                onChange={(e) => {
                  const parts = e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .slice(0, 3);
                  setData({
                    ...data,
                    identity: {
                      ...data.identity,
                      headlineLines: [
                        parts[0] || "",
                        parts[1] || "",
                        parts[2] || "",
                      ],
                    },
                  });
                }}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>
                Hero Bio (follows auto-calculated experience duration)
              </label>
              <textarea
                rows={3}
                className={inputClass}
                value={data.identity.bio}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, bio: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Primary Stack</label>
              <input
                className={inputClass}
                value={data.identity.primaryStack}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, primaryStack: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Focus</label>
              <input
                className={inputClass}
                value={data.identity.focus}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, focus: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                className={inputClass}
                value={data.identity.email}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, email: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                className={inputClass}
                value={data.identity.phone}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, phone: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>GitHub URL</label>
              <input
                className={inputClass}
                value={data.identity.githubUrl}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, githubUrl: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input
                className={inputClass}
                value={data.identity.linkedinUrl}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, linkedinUrl: e.target.value },
                  })
                }
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Resume Download URL / Path</label>
              <input
                className={inputClass}
                value={data.identity.resumeUrl}
                onChange={(e) =>
                  setData({
                    ...data,
                    identity: { ...data.identity, resumeUrl: e.target.value },
                  })
                }
              />
            </div>
          </div>
        )}

        {activeTab === "experience" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">
                Use <code className="text-indicator">YYYY-MM</code> for dates
                and leave End Date blank for Present. Total experience updates
                automatically.
              </p>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    experiences: [
                      {
                        organization: "New Company",
                        role: "Software Developer",
                        location: "India",
                        startDate: "2026-12",
                        endDate: null,
                        highlights: ["Describe key engineering impact here."],
                      },
                      ...data.experiences,
                    ],
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 border border-structure bg-chassis px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-signal hover:border-indicator"
              >
                <Plus className="h-3.5 w-3.5 text-indicator" />
                Add Company
              </button>
            </div>

            {data.experiences.map((exp, idx) => (
              <div
                key={`${exp.organization}-${idx}`}
                className="space-y-4 border border-structure bg-chassis p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-indicator">
                    Role #{idx + 1}
                  </span>
                  {data.experiences.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setData({
                          ...data,
                          experiences: data.experiences.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-red-400 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Organization</label>
                    <input
                      className={inputClass}
                      value={exp.organization}
                      onChange={(e) => {
                        const next = [...data.experiences];
                        next[idx] = { ...exp, organization: e.target.value };
                        setData({ ...data, experiences: next });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Role Title</label>
                    <input
                      className={inputClass}
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...data.experiences];
                        next[idx] = { ...exp, role: e.target.value };
                        setData({ ...data, experiences: next });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      value={exp.location}
                      onChange={(e) => {
                        const next = [...data.experiences];
                        next[idx] = { ...exp, location: e.target.value };
                        setData({ ...data, experiences: next });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Start (YYYY-MM)</label>
                      <input
                        className={inputClass}
                        value={exp.startDate}
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[idx] = { ...exp, startDate: e.target.value };
                          setData({ ...data, experiences: next });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        End (YYYY-MM or blank)
                      </label>
                      <input
                        className={inputClass}
                        value={exp.endDate ?? ""}
                        placeholder="Present"
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[idx] = {
                            ...exp,
                            endDate: e.target.value.trim() || null,
                          };
                          setData({ ...data, experiences: next });
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Highlights (one bullet per line)
                  </label>
                  <textarea
                    rows={5}
                    className={inputClass}
                    value={exp.highlights.join("\n")}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = {
                        ...exp,
                        highlights: e.target.value.split("\n"),
                      };
                      setData({ ...data, experiences: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">
                Toggle <strong>Featured</strong> to show up to 4 cards on the
                home page. Leave Live URL blank to show only the Code link.
              </p>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    projects: [
                      {
                        slug: `project-${Date.now()}`,
                        title: "New Project",
                        category: "Full-Stack",
                        summary: "Concise description of what this builds.",
                        repoUrl: "https://github.com/AtanuBiswas1",
                        liveUrl: "",
                        metrics: [{ label: "STACK", value: "NEXT.JS" }],
                        tags: ["TypeScript", "React"],
                        featured: false,
                      },
                      ...data.projects,
                    ],
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 border border-structure bg-chassis px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-signal hover:border-indicator"
              >
                <Plus className="h-3.5 w-3.5 text-indicator" />
                Add Project
              </button>
            </div>

            {data.projects.map((project, idx) => (
              <div
                key={`${project.slug}-${idx}`}
                className="space-y-4 border border-structure bg-chassis p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-signal">
                    <input
                      type="checkbox"
                      checked={project.featured}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = { ...project, featured: e.target.checked };
                        setData({ ...data, projects: next });
                      }}
                    />
                    Featured on Home
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        projects: data.projects.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-red-400 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Project
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={project.title}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = { ...project, title: e.target.value };
                        setData({ ...data, projects: next });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Category</label>
                    <select
                      className={inputClass}
                      value={project.category}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = {
                          ...project,
                          category: e.target.value as ProjectCategory,
                        };
                        setData({ ...data, projects: next });
                      }}
                    >
                      <option value="Full-Stack">Full-Stack</option>
                      <option value="Systems & AI">Systems &amp; AI</option>
                      <option value="Platform">Platform</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Code Repo URL</label>
                    <input
                      className={inputClass}
                      value={project.repoUrl}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = { ...project, repoUrl: e.target.value };
                        setData({ ...data, projects: next });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Live URL (optional)</label>
                    <input
                      className={inputClass}
                      value={project.liveUrl ?? ""}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = {
                          ...project,
                          liveUrl: e.target.value.trim() || undefined,
                        };
                        setData({ ...data, projects: next });
                      }}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Summary</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={project.summary}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = { ...project, summary: e.target.value };
                        setData({ ...data, projects: next });
                      }}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Tags (comma-separated)
                    </label>
                    <input
                      className={inputClass}
                      value={project.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[idx] = {
                          ...project,
                          tags: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setData({ ...data, projects: next });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-5">
            {data.skills.primaryColumns.map((col, idx) => (
              <div
                key={col.title}
                className="border border-structure bg-chassis p-5"
              >
                <label className={labelClass}>{col.title} (comma-separated)</label>
                <input
                  className={inputClass}
                  value={col.items.join(", ")}
                  onChange={(e) => {
                    const nextCols = [...data.skills.primaryColumns];
                    nextCols[idx] = {
                      ...col,
                      items: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setData({
                      ...data,
                      skills: { ...data.skills, primaryColumns: nextCols },
                    });
                  }}
                />
              </div>
            ))}

            <div className="border border-structure bg-chassis p-5">
              <label className={labelClass}>
                {data.skills.specialized.title} (comma-separated)
              </label>
              <input
                className={inputClass}
                value={data.skills.specialized.items.join(", ")}
                onChange={(e) =>
                  setData({
                    ...data,
                    skills: {
                      ...data.skills,
                      specialized: {
                        ...data.skills.specialized,
                        items: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    },
                  })
                }
              />
            </div>
          </div>
        )}

        {activeTab === "education" && (
          <div className="space-y-5">
            {data.education.map((edu, idx) => (
              <div
                key={edu.degree}
                className="grid grid-cols-1 gap-4 border border-structure bg-chassis p-5 md:grid-cols-2"
              >
                <div>
                  <label className={labelClass}>Degree</label>
                  <input
                    className={inputClass}
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      setData({ ...data, education: next });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>CGPA</label>
                  <input
                    className={inputClass}
                    value={edu.cgpa}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, cgpa: e.target.value };
                      setData({ ...data, education: next });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Institution</label>
                  <input
                    className={inputClass}
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, institution: e.target.value };
                      setData({ ...data, education: next });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>University</label>
                  <input
                    className={inputClass}
                    value={edu.university}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, university: e.target.value };
                      setData({ ...data, education: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "posts" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted">
                Write technical notes &amp; blog posts published under{" "}
                <code className="text-indicator">/blogs</code>. Separate
                paragraphs with a blank line.
              </p>
              <button
                type="button"
                onClick={() => {
                  const id = Date.now();
                  setData({
                    ...data,
                    posts: [
                      {
                        slug: `new-note-${id}`,
                        title: "New Engineering Note",
                        date: "Dec 2026",
                        readTime: "3 MIN READ",
                        tags: ["TypeScript", "Web"],
                        summary: "Short summary of what this post covers.",
                        sections: [
                          {
                            heading: "Overview",
                            body: ["Write your first paragraph here."],
                          },
                        ],
                      },
                      ...data.posts,
                    ],
                  });
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-structure bg-chassis px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-signal hover:border-indicator"
              >
                <Plus className="h-3.5 w-3.5 text-indicator" />
                Add Blog Post
              </button>
            </div>

            {data.posts.map((post, postIdx) => (
              <div
                key={`${post.slug}-${postIdx}`}
                className="space-y-4 border border-structure bg-chassis p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-indicator">
                    Post #{postIdx + 1} · /blogs/{post.slug}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        posts: data.posts.filter((_, i) => i !== postIdx),
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-red-400 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Post
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Post Title</label>
                    <input
                      className={inputClass}
                      value={post.title}
                      onChange={(e) => {
                        const next = [...data.posts];
                        next[postIdx] = { ...post, title: e.target.value };
                        setData({ ...data, posts: next });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>URL Slug</label>
                    <input
                      className={inputClass}
                      value={post.slug}
                      onChange={(e) => {
                        const next = [...data.posts];
                        next[postIdx] = {
                          ...post,
                          slug: e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]+/g, "-")
                            .replace(/^-|-$/g, ""),
                        };
                        setData({ ...data, posts: next });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Date</label>
                      <input
                        className={inputClass}
                        value={post.date}
                        onChange={(e) => {
                          const next = [...data.posts];
                          next[postIdx] = { ...post, date: e.target.value };
                          setData({ ...data, posts: next });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Read Time</label>
                      <input
                        className={inputClass}
                        value={post.readTime}
                        onChange={(e) => {
                          const next = [...data.posts];
                          next[postIdx] = { ...post, readTime: e.target.value };
                          setData({ ...data, posts: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Tags (comma-separated)</label>
                    <input
                      className={inputClass}
                      value={post.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...data.posts];
                        next[postIdx] = {
                          ...post,
                          tags: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setData({ ...data, posts: next });
                      }}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Summary</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={post.summary}
                      onChange={(e) => {
                        const next = [...data.posts];
                        next[postIdx] = { ...post, summary: e.target.value };
                        setData({ ...data, posts: next });
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-3 border-t border-structure pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                      Article Sections
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...data.posts];
                        next[postIdx] = {
                          ...post,
                          sections: [
                            ...post.sections,
                            {
                              heading: "New Section",
                              body: ["Add paragraph content here."],
                            },
                          ],
                        };
                        setData({ ...data, posts: next });
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 border border-structure bg-void px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-signal hover:border-indicator"
                    >
                      <Plus className="h-3 w-3 text-indicator" />
                      Add Section
                    </button>
                  </div>

                  {post.sections.map((section, secIdx) => (
                    <div
                      key={secIdx}
                      className="space-y-2 border border-structure bg-void p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          className={inputClass}
                          value={section.heading}
                          placeholder="Section heading"
                          onChange={(e) => {
                            const next = [...data.posts];
                            const nextSecs = [...post.sections];
                            nextSecs[secIdx] = {
                              ...section,
                              heading: e.target.value,
                            };
                            next[postIdx] = { ...post, sections: nextSecs };
                            setData({ ...data, posts: next });
                          }}
                        />
                        {post.sections.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...data.posts];
                              next[postIdx] = {
                                ...post,
                                sections: post.sections.filter(
                                  (_, i) => i !== secIdx
                                ),
                              };
                              setData({ ...data, posts: next });
                            }}
                            className="shrink-0 cursor-pointer text-[10px] text-red-400 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={4}
                        className={inputClass}
                        value={section.body.join("\n\n")}
                        onChange={(e) => {
                          const next = [...data.posts];
                          const nextSecs = [...post.sections];
                          nextSecs[secIdx] = {
                            ...section,
                            body: e.target.value
                              .split(/\n\s*\n/)
                              .map((p) => p.trim())
                              .filter(Boolean),
                          };
                          next[postIdx] = { ...post, sections: nextSecs };
                          setData({ ...data, posts: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
