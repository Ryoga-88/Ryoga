import { readFile } from "node:fs/promises";
import path from "node:path";
import { isBooksPreviewRequest } from "app/lib/books-preview.mjs";
import { KINDLE_BOOK_SLUG_PATTERN, KINDLE_COVERS_DIR } from "app/lib/books.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

function notFound() {
  return new Response(null, { status: 404, headers });
}

export async function GET(request, { params }) {
  if (!isBooksPreviewRequest(request.headers)) return notFound();
  const { slug } = await params;
  if (!KINDLE_BOOK_SLUG_PATTERN.test(slug)) return notFound();

  let cover;
  try {
    cover = await readFile(path.join(KINDLE_COVERS_DIR, `${slug}.webp`));
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") return notFound();
    throw error;
  }
  if (cover.toString("ascii", 0, 4) !== "RIFF" || cover.toString("ascii", 8, 12) !== "WEBP") return notFound();
  return new Response(new Uint8Array(cover), { headers: { ...headers, "Content-Type": "image/webp" } });
}
