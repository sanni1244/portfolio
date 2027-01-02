import { getStoredImage } from "@/lib/data";

// Serves images saved in the database as data URLs.
// /api/media/profile/<version> and /api/media/project/<id>/<version>; the version changes when the image does.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const [kind, id] = slug;
  try {
    const dataUrl = await getStoredImage(kind, kind === "project" ? id : undefined);
    const match = dataUrl?.match(/^data:([^;,]+);base64,([\s\S]*)$/);
    if (!match) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(Buffer.from(match[2], "base64")), {
      headers: {
        "Content-Type": match[1],
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
