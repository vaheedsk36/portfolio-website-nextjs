const MEDIUM_RSS = "https://medium.com/feed/@vaheedsk36";

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function pickCdata(block, tag) {
  const cdata = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`).exec(block);
  if (cdata) return cdata[1];
  const plain = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`).exec(block);
  return plain ? decodeEntities(plain[1]) : "";
}

function estimateReadTime(html) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function slugOf(url) {
  return url.split("?")[0].replace(/\/$/, "").split("/").pop();
}

async function fetchFeed() {
  const res = await fetch(MEDIUM_RSS, {
    next: { revalidate: 3600 },
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
  });
  if (!res.ok) return [];
  const xml = await res.text();
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const link = pickCdata(block, "link").split("?")[0];
    const content = pickCdata(block, "content:encoded") || pickCdata(block, "description");
    const brief = content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
    items.push({
      slug: slugOf(link),
      title: pickCdata(block, "title"),
      url: link,
      publishedAt: pickCdata(block, "pubDate"),
      brief,
      readTimeInMinutes: estimateReadTime(content),
    });
  }
  return items;
}

/**
 * Returns Medium posts for the Writing section.
 * - If `curated` (an array of slugs) is provided, returns those posts in that
 *   order, resolving live date / read-time / brief from the feed. Curated
 *   slugs not found in the feed are skipped (keeps off-brand posts out).
 * - Otherwise falls back to the `limit` most recent posts from the feed.
 */
export async function getMediumPosts(curated = null, limit = 3) {
  try {
    const feed = await fetchFeed();
    if (feed.length === 0) return [];

    if (Array.isArray(curated) && curated.length > 0) {
      const bySlug = new Map(feed.map((p) => [p.slug, p]));
      const picked = curated
        .map((slug) => bySlug.get(slugOf(slug)))
        .filter(Boolean);
      return picked.slice(0, limit);
    }

    return feed.slice(0, limit);
  } catch (err) {
    console.error("medium fetch failed", err);
    return [];
  }
}
