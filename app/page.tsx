import Home from "./components/home";
import { getProfile, getProjects } from "@/lib/data";
import { getGithubProjects } from "@/lib/github";

// Built on the server and cached; admin saves refresh it straight away.
export const revalidate = 3600;

export default async function Page() {
  const [profile, projects, githubProjects] = await Promise.all([getProfile(), getProjects(), getGithubProjects()]);
  return <Home initialProfile={profile} initialProjects={projects} githubProjects={githubProjects} />;
}
