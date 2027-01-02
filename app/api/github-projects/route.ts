import { NextResponse } from "next/server";
import { getGithubProjects } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  const projects = await getGithubProjects();
  return NextResponse.json(projects, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
