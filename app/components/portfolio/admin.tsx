"use client";

import React from "react";
import { ArrowRight, LogOut, Settings, X } from "lucide-react";
import type { Profile, Project } from "./types";

const input =
  "w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white placeholder:text-zinc-600 transition focus:border-teal-300/70 focus:outline-none focus:ring-2 focus:ring-teal-300/20";
const labelCls = "text-[11px] font-semibold uppercase tracking-wider text-zinc-500";
const primaryBtn =
  "inline-flex items-center justify-center rounded-xl bg-teal-300 px-7 py-3 text-sm font-semibold text-black transition hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d10]";

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block space-y-2 ${className || ""}`}>
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <legend className="px-1 text-sm font-semibold text-zinc-300">{title}</legend>
      {children}
    </fieldset>
  );
}

/* ------------------------------------------------------------- Login UI */

export function AdminToggle({
  isAdmin,
  showLogin,
  passwordInput,
  onToggle,
  onPasswordChange,
  onLogin,
  onLogout,
}: {
  isAdmin: boolean;
  showLogin: boolean;
  passwordInput: string;
  onToggle: () => void;
  onPasswordChange: (value: string) => void;
  onLogin: (e: React.FormEvent) => void;
  onLogout: () => void;
}) {
  if (isAdmin) {
    return (
      <button
        type="button"
        onClick={onLogout}
        className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-300/10 px-3.5 py-2 text-xs font-semibold text-teal-200 transition hover:bg-teal-300 hover:text-black"
      >
        <LogOut className="size-3.5" aria-hidden />
        Log out
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Admin"
        aria-expanded={showLogin}
        className="grid size-9 place-items-center rounded-full text-zinc-600 transition hover:bg-white/5 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
      >
        <Settings className="size-4" aria-hidden />
      </button>
      {showLogin && (
        <form
          onSubmit={onLogin}
          className="absolute right-0 top-12 flex w-64 overflow-hidden rounded-xl border border-white/10 bg-[#0d0f13] shadow-2xl"
        >
          <input
            type="password"
            autoFocus
            value={passwordInput}
            onChange={(e) => onPasswordChange(e.target.value)}
            aria-label="Admin password"
            placeholder="Password"
            className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
          />
          <button type="submit" aria-label="Log in" className="grid w-11 place-items-center border-l border-white/10 text-zinc-400 transition hover:text-teal-300">
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Admin form */

export type AdminTab = "profile" | "project" | "github";

export interface ProjectForm {
  title: string;
  role: string;
  date: string;
  url: string;
  githubUrl: string;
  demoUrl: string;
  articleUrl: string;
  designUrl: string;
  tags: string;
  image: string;
  description: string;
}

export function AdminPanel({
  adminTab,
  setAdminTab,
  editProfile,
  setEditProfile,
  profileImageMode,
  setProfileImageMode,
  onSaveProfile,
  form,
  setForm,
  projectImageMode,
  setProjectImageMode,
  editingProjectId,
  onCancelEdit,
  onSaveProject,
  onFileUpload,
  githubProjects,
  hiddenRepos,
  devRepos,
  backendRepos,
  onToggleRepo,
}: {
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  editProfile: Profile;
  setEditProfile: (profile: Profile) => void;
  profileImageMode: "url" | "upload";
  setProfileImageMode: (mode: "url" | "upload") => void;
  onSaveProfile: (e: React.FormEvent) => void;
  form: ProjectForm;
  setForm: (form: ProjectForm) => void;
  projectImageMode: "url" | "upload";
  setProjectImageMode: (mode: "url" | "upload") => void;
  editingProjectId: string | null;
  onCancelEdit: () => void;
  onSaveProject: (e: React.FormEvent) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => void;
  githubProjects: Project[];
  hiddenRepos: string[];
  devRepos: string[];
  backendRepos: string[];
  onToggleRepo: (field: RepoList, repo: string) => void;
}) {
  const p = editProfile;
  const setP = (key: keyof Profile, value: string) => setEditProfile({ ...p, [key]: value });
  const setF = (key: keyof ProjectForm, value: string) => setForm({ ...form, [key]: value });

  const fileInput =
    "w-full cursor-pointer rounded-xl border border-white/10 bg-black/40 p-2 text-sm text-zinc-400 file:mr-4 file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-white/15";

  return (
    <section id="admin" className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-[2rem] border border-white/10 bg-[#0b0d10] p-6 shadow-2xl md:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">Admin</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {adminTab === "profile" ? "Edit profile" : adminTab === "github" ? "GitHub repos" : editingProjectId ? "Edit project" : "Add a project"}
            </h2>
          </div>
          <div className="flex rounded-full border border-white/10 bg-black/40 p-1" role="tablist">
            {(["profile", "project", "github"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={adminTab === tab}
                onClick={() => setAdminTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${adminTab === tab ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {tab === "profile" ? "Profile" : tab === "github" ? "GitHub" : "Projects"}
              </button>
            ))}
          </div>
        </div>

        {adminTab === "github" ? (
          <RepoSwitches projects={githubProjects} hiddenRepos={hiddenRepos} devRepos={devRepos} backendRepos={backendRepos} onToggle={onToggleRepo} />
        ) : adminTab === "profile" ? (
          <form onSubmit={onSaveProfile} className="mt-10 space-y-6">
            <div className="grid gap-5 md:grid-cols-4">
              <Field label="Greeting">
                <input type="text" value={p.greeting || ""} onChange={(e) => setP("greeting", e.target.value)} className={input} />
              </Field>
              <Field label="Full name">
                <input type="text" value={p.name || ""} onChange={(e) => setP("name", e.target.value)} className={input} />
              </Field>
              <Field label="Main title">
                <input type="text" value={p.title || ""} onChange={(e) => setP("title", e.target.value)} className={input} />
              </Field>
              <Field label="Subtitle">
                <input type="text" value={p.subtitle || ""} onChange={(e) => setP("subtitle", e.target.value)} className={input} />
              </Field>
            </div>

            <Group title="Projects section text">
              <div className="grid gap-5 md:grid-cols-3">
                <Field label="Small label">
                  <input type="text" value={p.portfolioHeading || ""} onChange={(e) => setP("portfolioHeading", e.target.value)} className={input} />
                </Field>
                <Field label="Main title">
                  <input type="text" value={p.portfolioTitle || ""} onChange={(e) => setP("portfolioTitle", e.target.value)} className={input} />
                </Field>
                <Field label="Subtitle">
                  <input type="text" value={p.portfolioSubtitle || ""} onChange={(e) => setP("portfolioSubtitle", e.target.value)} className={input} />
                </Field>
              </div>
            </Group>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Tech stack (comma separated)">
                <input type="text" value={p.skills || ""} onChange={(e) => setP("skills", e.target.value)} className={input} />
              </Field>
              <Field label="Tools & platforms (comma separated)">
                <input type="text" value={p.tools || ""} onChange={(e) => setP("tools", e.target.value)} className={input} />
              </Field>
              <Field label="Email">
                <input type="email" value={p.email || ""} onChange={(e) => setP("email", e.target.value)} className={input} />
              </Field>
              <Field label="Phone">
                <input type="text" value={p.phone || ""} onChange={(e) => setP("phone", e.target.value)} className={input} />
              </Field>
              <Field label="GitHub URL">
                <input type="url" value={p.github || ""} onChange={(e) => setP("github", e.target.value)} className={input} />
              </Field>
              <Field label="LinkedIn URL">
                <input type="url" value={p.linkedin || ""} onChange={(e) => setP("linkedin", e.target.value)} className={input} />
              </Field>
              <Field label="Twitter URL">
                <input type="url" value={p.twitter || ""} onChange={(e) => setP("twitter", e.target.value)} className={input} />
              </Field>
              <Field label="Résumé link">
                <input type="url" value={p.resumeUrl || ""} onChange={(e) => setP("resumeUrl", e.target.value)} className={input} />
              </Field>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={labelCls}>Portrait image</span>
                <button type="button" onClick={() => setProfileImageMode(profileImageMode === "url" ? "upload" : "url")} className="text-xs text-teal-300 hover:underline">
                  {profileImageMode === "url" ? "Switch to upload" : "Switch to URL"}
                </button>
              </div>
              {profileImageMode === "url" ? (
                <input type="text" inputMode="url" value={p.portraitImage || ""} onChange={(e) => setP("portraitImage", e.target.value)} className={input} placeholder="https://..." aria-label="Portrait image URL" />
              ) : (
                <input type="file" accept="image/*" onChange={(e) => onFileUpload(e, (val) => setEditProfile({ ...p, portraitImage: val }))} className={fileInput} aria-label="Upload portrait image" />
              )}
            </div>

            <Field label="Bio / about">
              <textarea rows={4} value={p.description || ""} onChange={(e) => setP("description", e.target.value)} className={`${input} resize-none`} />
            </Field>

            <button type="submit" className={primaryBtn}>
              Save profile
            </button>
          </form>
        ) : (
          <form onSubmit={onSaveProject} className="mt-10 space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Project title">
                <input type="text" value={form.title} onChange={(e) => setF("title", e.target.value)} className={input} />
              </Field>
              <Field label="Your role">
                <input type="text" value={form.role} onChange={(e) => setF("role", e.target.value)} className={input} placeholder="Frontend Dev, UI Engineer..." />
              </Field>
              <Field label="Date / year">
                <input type="text" value={form.date} onChange={(e) => setF("date", e.target.value)} className={input} />
              </Field>
            </div>

            <Group title="Project links">
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <Field label="Live site URL">
                  <input type="url" value={form.url} onChange={(e) => setF("url", e.target.value)} className={input} />
                </Field>
                <Field label="GitHub repo">
                  <input type="url" value={form.githubUrl} onChange={(e) => setF("githubUrl", e.target.value)} className={input} />
                </Field>
                <Field label="Interactive demo">
                  <input type="url" value={form.demoUrl} onChange={(e) => setF("demoUrl", e.target.value)} className={input} />
                </Field>
                <Field label="Case study / article">
                  <input type="url" value={form.articleUrl} onChange={(e) => setF("articleUrl", e.target.value)} className={input} />
                </Field>
                <Field label="Figma / design URL">
                  <input type="url" value={form.designUrl} onChange={(e) => setF("designUrl", e.target.value)} className={input} />
                </Field>
              </div>
            </Group>

            <Field label="Tech stack (tags, comma separated)">
              <input type="text" value={form.tags} onChange={(e) => setF("tags", e.target.value)} className={input} placeholder="React, Next.js, Framer Motion..." />
            </Field>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={labelCls}>Cover image</span>
                <button type="button" onClick={() => setProjectImageMode(projectImageMode === "url" ? "upload" : "url")} className="text-xs text-teal-300 hover:underline">
                  {projectImageMode === "url" ? "Switch to upload" : "Switch to URL"}
                </button>
              </div>
              {projectImageMode === "url" ? (
                <input type="text" inputMode="url" value={form.image} onChange={(e) => setF("image", e.target.value)} className={input} placeholder="Leave empty for default" aria-label="Cover image URL" />
              ) : (
                <input type="file" accept="image/*" onChange={(e) => onFileUpload(e, (val) => setForm({ ...form, image: val }))} className={fileInput} aria-label="Upload cover image" />
              )}
            </div>

            <Field label="Description">
              <textarea rows={4} value={form.description} onChange={(e) => setF("description", e.target.value)} className={`${input} resize-none`} />
            </Field>

            <div className="flex flex-wrap gap-3">
              <button type="submit" className={primaryBtn}>
                {editingProjectId ? "Update project" : "Publish project"}
              </button>
              {editingProjectId && (
                <button type="button" onClick={onCancelEdit} className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white">
                  <X className="size-4" aria-hidden />
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export type RepoList = "hiddenRepos" | "devRepos" | "backendRepos";

function RepoSwitches({
  projects,
  hiddenRepos,
  devRepos,
  backendRepos,
  onToggle,
}: {
  projects: Project[];
  hiddenRepos: string[];
  devRepos: string[];
  backendRepos: string[];
  onToggle: (field: RepoList, repo: string) => void;
}) {
  const lower = (list: string[]) => new Set(list.map((r) => r.toLowerCase()));
  const hidden = lower(hiddenRepos);
  const dev = lower(devRepos);
  const backend = lower(backendRepos);
  const repos = projects.filter((p) => p.repo).sort((a, b) => (a.repo || "").localeCompare(b.repo || ""));
  const shownCount = repos.filter((p) => !hidden.has((p.repo || "").toLowerCase())).length;

  if (repos.length === 0) {
    return <p className="mt-10 text-sm text-zinc-500">No GitHub projects with a live site found yet. The list refreshes about once an hour.</p>;
  }

  const chip = (active: boolean) =>
    `rounded-full border px-2.5 py-1 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
      active ? "border-amber-300/40 bg-amber-300/15 text-amber-200" : "border-white/10 text-zinc-500 hover:text-zinc-300"
    }`;

  return (
    <div className="mt-10">
      <p className="text-sm text-zinc-400">
        {shownCount} of {repos.length} GitHub projects with a live site show on the portfolio. Repos without a live site never show. Changes save straight away.
      </p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {repos.map((p) => {
          const repo = p.repo as string;
          const key = repo.toLowerCase();
          const on = !hidden.has(key);
          return (
            <li key={p.id} className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{repo}</p>
                  <p className="truncate text-xs text-zinc-500">{p.url}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Show ${repo} on the portfolio`}
                  onClick={() => onToggle("hiddenRepos", repo)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${on ? "bg-teal-300" : "bg-white/15"}`}
                >
                  <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" aria-pressed={dev.has(key)} onClick={() => onToggle("devRepos", repo)} className={chip(dev.has(key))}>
                  In development
                </button>
                <button type="button" aria-pressed={backend.has(key)} onClick={() => onToggle("backendRepos", repo)} className={chip(backend.has(key))}>
                  Backend / API only
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
