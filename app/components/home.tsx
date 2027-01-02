"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Profile, Project } from "./portfolio/types";
import { Contact, Experience, Hero, Marquee, Nav, Stack, Work } from "./portfolio/sections";
import { AdminPanel, AdminToggle, type AdminTab, type ProjectForm, type RepoList } from "./portfolio/admin";
import { DEFAULT_BACKEND_REPOS, DEFAULT_DEV_REPOS, DEFAULT_HIDDEN_REPOS, REPO_TITLES } from "./portfolio/content";

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
];

const EMPTY_FORM: ProjectForm = {
  title: "",
  role: "",
  date: "",
  url: "",
  githubUrl: "",
  demoUrl: "",
  articleUrl: "",
  designUrl: "",
  tags: "",
  image: "",
  description: "",
};

const DEFAULT_PROFILE: Profile = {
  greeting: "I'm",
  name: "Sanni Opeyemi",
  title: "FULL STACK",
  subtitle: "DEVELOPER",
  description: "",
  email: "",
  portraitImage: "",
  skills: "React, Next.js, TypeScript, JavaScript, Tailwind CSS",
  tools: "Node.js, Git, Figma, Vercel",
  portfolioHeading: "Selected Work",
  portfolioTitle: "RECENT",
  portfolioSubtitle: "PROJECTS",
};

function normalizeUrl(url?: string): string {
  if (!url) return "";
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "")}${u.pathname.replace(/\/+$/, "")}`.toLowerCase();
  } catch {
    return "";
  }
}

// Database projects come first; GitHub projects already listed there are skipped.
function mergeProjects(dbProjects: Project[], githubProjects: Project[]): Project[] {
  const db = dbProjects.filter((p): p is Project => p != null);
  const known = new Set<string>();
  db.forEach((p) => {
    [p.url, p.githubUrl].forEach((u) => {
      const key = normalizeUrl(u);
      if (key && key !== "github.com/sanni1244") known.add(key);
    });
  });
  const fresh = githubProjects.filter((p) => ![p.url, p.githubUrl].some((u) => known.has(normalizeUrl(u))));
  return [...db, ...fresh];
}

export default function Home({
  initialProfile,
  initialProjects,
  githubProjects,
}: {
  initialProfile: Profile;
  initialProjects: Project[];
  githubProjects: Project[];
}) {
  const startProfile = initialProfile && Object.keys(initialProfile).length > 0 ? initialProfile : DEFAULT_PROFILE;
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const isLoading = false;
  const [notice, setNotice] = useState<string | null>(null);

  const [adminTab, setAdminTab] = useState<AdminTab>("project");

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [profile, setProfile] = useState<Profile>(startProfile);
  const [editProfile, setEditProfile] = useState<Profile>(startProfile);
  const [profileImageMode, setProfileImageMode] = useState<"url" | "upload">("url");

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>(EMPTY_FORM);
  const [projectImageMode, setProjectImageMode] = useState<"url" | "upload">("url");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const convertToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setNotice("That image is too large. Please keep images under 2MB.");
        return;
      }
      const base64 = await convertToBase64(file);
      setter(base64);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "LAZARUS") {
      setIsAdmin(true);
    }
    setShowLogin(false);
    setPasswordInput("");
  };

  const cancelEdit = () => {
    setEditingProjectId(null);
    setForm(EMPTY_FORM);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    cancelEdit();
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalImage = form.image.trim() !== "" ? form.image : DEFAULT_IMAGES[Math.floor(Math.random() * DEFAULT_IMAGES.length)];
    const projectData = { ...form, image: finalImage };

    try {
      const method = editingProjectId ? "PUT" : "POST";
      const body = editingProjectId ? { id: editingProjectId, ...projectData } : projectData;

      const response = await fetch("/api/projects", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        if (editingProjectId) {
          setProjects(projects.map((p) => (p.id === editingProjectId ? data.project : p)));
        } else {
          setProjects([...projects, data.project]);
        }
        cancelEdit();
        setNotice("Project saved.");
      } else {
        setNotice("Failed to save project.");
      }
    } catch (error) {
      console.error("Error saving project:", error);
      setNotice("Failed to save project.");
    }
  };

  const startEditProject = (project: Project) => {
    setAdminTab("project");
    setEditingProjectId(project.id);
    setForm({
      title: project.title || "",
      role: project.role || "",
      date: project.date || "",
      url: project.url || "",
      githubUrl: project.githubUrl || "",
      demoUrl: project.demoUrl || "",
      articleUrl: project.articleUrl || "",
      designUrl: project.designUrl || "",
      tags: project.tags || "",
      image: project.image || "",
      description: project.description || "",
    });
    setProjectImageMode(project.image?.startsWith("data:image") ? "upload" : "url");
    document.getElementById("admin")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this project?")) return;
    try {
      const response = await fetch("/api/projects", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (response.ok) {
        setProjects(projects.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editProfile),
      });
      if (response.ok) {
        setProfile(editProfile);
        setNotice("Profile updated.");
      } else {
        setNotice("Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setNotice("Failed to update profile.");
    }
  };

  const hiddenRepos = profile.hiddenRepos ?? DEFAULT_HIDDEN_REPOS;
  const devRepos = profile.devRepos ?? DEFAULT_DEV_REPOS;
  const backendRepos = profile.backendRepos ?? DEFAULT_BACKEND_REPOS;
  const lower = (list: string[]) => new Set(list.map((r) => r.toLowerCase()));
  const hiddenSet = lower(hiddenRepos);
  const devSet = lower(devRepos);
  const backendSet = lower(backendRepos);
  const repoKey = (p: Project) => (p.source === "github" && p.repo ? p.repo.toLowerCase() : "");
  // Only projects with a live deployment make it onto the page.
  const visibleProjects = mergeProjects(projects, githubProjects)
    .filter((p) => !!p.url && !hiddenSet.has(repoKey(p)))
    .map((p) => ({
      ...p,
      title: REPO_TITLES[repoKey(p)] || p.title,
      inDevelopment: devSet.has(repoKey(p)),
      backendOnly: backendSet.has(repoKey(p)),
    }));

  const handleToggleRepo = async (field: RepoList, repo: string) => {
    const current = field === "hiddenRepos" ? hiddenRepos : field === "devRepos" ? devRepos : backendRepos;
    const key = repo.toLowerCase();
    const has = current.some((r) => r.toLowerCase() === key);
    const next = has ? current.filter((r) => r.toLowerCase() !== key) : [...current, repo];
    const previous = profile[field];
    setProfile((p) => ({ ...p, [field]: next }));
    setEditProfile((p) => ({ ...p, [field]: next }));
    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: next }),
      });
      if (!response.ok) throw new Error("save failed");
    } catch (error) {
      console.error("Error saving repo setting:", error);
      setProfile((p) => ({ ...p, [field]: previous }));
      setEditProfile((p) => ({ ...p, [field]: previous }));
      setNotice("Couldn't save that change.");
    }
  };

  const adminToggle = (
    <AdminToggle
      isAdmin={isAdmin}
      showLogin={showLogin}
      passwordInput={passwordInput}
      onToggle={() => setShowLogin(!showLogin)}
      onPasswordChange={setPasswordInput}
      onLogin={handleLogin}
      onLogout={handleLogout}
    />
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#07080a] text-zinc-300 selection:bg-teal-300/30 selection:text-teal-50">
        <a
          href="#work"
          className="sr-only z-[60] rounded-full bg-white px-4 py-2 text-sm font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to projects
        </a>

        <Nav profile={profile} adminSlot={adminToggle} />

        <main>
          <Hero profile={profile} isLoading={isLoading} />
          <Marquee profile={profile} />
          <Work
            profile={profile}
            projects={visibleProjects}
            isLoading={isLoading}
            isAdmin={isAdmin}
            onEdit={startEditProject}
            onDelete={handleDeleteProject}
          />
          <Experience />
          <Stack />

          {isAdmin && (
            <AdminPanel
              adminTab={adminTab}
              setAdminTab={setAdminTab}
              editProfile={editProfile}
              setEditProfile={setEditProfile}
              profileImageMode={profileImageMode}
              setProfileImageMode={setProfileImageMode}
              onSaveProfile={handleUpdateProfile}
              form={form}
              setForm={setForm}
              projectImageMode={projectImageMode}
              setProjectImageMode={setProjectImageMode}
              editingProjectId={editingProjectId}
              onCancelEdit={cancelEdit}
              onSaveProject={handleSaveProject}
              onFileUpload={handleFileUpload}
              githubProjects={githubProjects}
              hiddenRepos={hiddenRepos}
              devRepos={devRepos}
              backendRepos={backendRepos}
              onToggleRepo={handleToggleRepo}
            />
          )}

          <Contact profile={profile} />
        </main>

        {notice && (
          <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-white/10 bg-[#0d0f13] px-5 py-3 text-sm text-white shadow-2xl">
            {notice}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
