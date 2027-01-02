import { createHash } from "crypto";
import { unstable_cache } from "next/cache";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import type { Profile, Project } from "@/app/components/portfolio/types";

// Server-side reads for the home page. Images stored in the database as base64 data URLs are
// swapped for /api/media/... links, so the page stays small and images can be optimized and cached.

export const PORTFOLIO_TAG = "portfolio";
export const MEDIA_PREFIX = "/api/media/";

type Doc = Record<string, unknown>;

async function getDb() {
  const client = await clientPromise;
  return client.db("portfolioData");
}

export function isDataUrl(value: unknown): value is string {
  return typeof value === "string" && value.startsWith("data:");
}

export function isMediaUrl(value: unknown): boolean {
  return typeof value === "string" && value.startsWith(MEDIA_PREFIX);
}

function version(value: string): string {
  return createHash("sha1").update(value).digest("hex").slice(0, 12);
}

export function toPublicProfile(doc: Doc | null): Profile {
  if (!doc) return {};
  const { _id, ...rest } = doc;
  void _id;
  const profile = rest as unknown as Profile;
  if (isDataUrl(profile.portraitImage)) {
    profile.portraitImage = `${MEDIA_PREFIX}profile/${version(profile.portraitImage)}`;
  }
  return profile;
}

export function toPublicProject(doc: Doc): Project {
  const { _id, ...rest } = doc;
  const id = String(_id);
  const project = { ...rest, id } as unknown as Project;
  if (isDataUrl(project.image)) {
    project.image = `${MEDIA_PREFIX}project/${id}/${version(project.image)}`;
  }
  return project;
}

export const getProfile = unstable_cache(
  async (): Promise<Profile> => {
    try {
      const db = await getDb();
      const doc = await db.collection("fe_profile").findOne({ _id: "main_profile" as unknown as ObjectId });
      return toPublicProfile(doc as Doc | null);
    } catch {
      return {};
    }
  },
  ["portfolio-profile"],
  { tags: [PORTFOLIO_TAG], revalidate: 3600 }
);

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => {
    try {
      const db = await getDb();
      const docs = await db.collection("fe_projects").find({}).toArray();
      return docs.map((d) => toPublicProject(d as Doc));
    } catch {
      return [];
    }
  },
  ["portfolio-projects"],
  { tags: [PORTFOLIO_TAG], revalidate: 3600 }
);

// Raw data URL for one stored image, or null.
export async function getStoredImage(kind: string, id?: string): Promise<string | null> {
  const db = await getDb();
  if (kind === "profile") {
    const doc = await db
      .collection("fe_profile")
      .findOne({ _id: "main_profile" as unknown as ObjectId }, { projection: { portraitImage: 1 } });
    return isDataUrl(doc?.portraitImage) ? (doc?.portraitImage as string) : null;
  }
  if (kind === "project" && id && ObjectId.isValid(id)) {
    const doc = await db.collection("fe_projects").findOne({ _id: new ObjectId(id) }, { projection: { image: 1 } });
    return isDataUrl(doc?.image) ? (doc?.image as string) : null;
  }
  return null;
}
