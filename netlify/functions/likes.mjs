// Like counter for blog posts, stored in Netlify Blobs (free). GET ?slug=x  |  POST ?slug=x&d=1 or d=-1
import { getStore } from "@netlify/blobs";

export default async (req) => {
  const url = new URL(req.url);
  const slug = (url.searchParams.get("slug") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 80);
  if (!slug) return Response.json({ error: "missing slug" }, { status: 400 });
  const store = getStore("likes");
  let n = parseInt((await store.get(slug)) || "0", 10) || 0;
  if (req.method === "POST") {
    n = Math.max(0, n + (url.searchParams.get("d") === "-1" ? -1 : 1));
    await store.set(slug, String(n));
  }
  return Response.json({ slug, likes: n }, { headers: { "Cache-Control": "no-store" } });
};

export const config = { path: "/api/likes" };
