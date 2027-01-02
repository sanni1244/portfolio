"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Profile, Project } from "./portfolio/types";
import { Contact, Experience, Hero, Marquee, Nav, Stack, Work } from "./portfolio/sections";
import { AdminPanel, AdminToggle, type AdminTab, type ProjectForm } from "./portfolio/admin";
import { DEFAULT_HIDDEN_REPOS } from "./portfolio/content";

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

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const [adminTab, setAdminTab] = useState<AdminTab>("project");

  const [projects, setProjects] = useState<Project[]>([]);
  const [githubProjects, setGithubProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [editProfile, setEditProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [profileImageMode, setProfileImageMode] = useState<"url" | "upload">("url");

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>(EMPTY_FORM);
  const [projectImageMode, setProjectImageMode] = useState<"url" | "upload">("url");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, profileRes, githubRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/profile"),
          fetch("/api/github-projects").catch(() => null),
        ]);

        if (githubRes && githubRes.ok) {
          const data = await githubRes.json();
          setGithubProjects(Array.isArray(data) ? data : []);
        }

        if (projectsRes.ok) {
          const data = await projectsRes.json();
          setProjects(Array.isArray(data) ? data : []);
        }
        if (profileRes.ok) {
          const data = await profileRes.json();
          if (data && Object.keys(data).length > 0) {
            setProfile(data);
            setEditProfile(data);
          }
        }
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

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
  const hiddenSet = new Set(hiddenRepos.map((r) => r.toLowerCase()));
  const isHidden = (p: Project) => p.source === "github" && !!p.repo && hiddenSet.has(p.repo.toLowerCase());
  const visibleProjects = mergeProjects(projects, githubProjects).filter((p) => !isHidden(p));

  const handleToggleRepo = async (repo: string) => {
    const key = repo.toLowerCase();
    const next = hiddenSet.has(key) ? hiddenRepos.filter((r) => r.toLowerCase() !== key) : [...hiddenRepos, repo];
    const previous = profile.hiddenRepos;
    setProfile((p) => ({ ...p, hiddenRepos: next }));
    setEditProfile((p) => ({ ...p, hiddenRepos: next }));
    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hiddenRepos: next }),
      });
      if (!response.ok) throw new Error("save failed");
    } catch (error) {
      console.error("Error saving repo visibility:", error);
      setProfile((p) => ({ ...p, hiddenRepos: previous }));
      setEditProfile((p) => ({ ...p, hiddenRepos: previous }));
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
