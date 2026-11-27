import { getMediumPosts } from "@/lib/medium";
import { writingPosts } from "@/data/site";
import { formatDatePost } from "@/lib/utils";
import { ArrowUpRight } from "../Glyphs";

const GRID = { gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" };

function PostCard({ post }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="post card lift reveal flex flex-col gap-4 rounded-[28px] border border-line bg-surface p-8 text-fg"
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.08em] text-muted">
        <span>{formatDatePost(post.publishedAt)}</span>
        <span>{post.readTimeInMinutes} min read</span>
      </div>
      <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em]">
        {post.title}
      </h3>
      <p className="flex-grow text-[15px] leading-[1.6] text-muted">{post.brief}</p>
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-accent">
        Read post
        <ArrowUpRight size={12} strokeWidth={2.4} className="post-arrow" />
      </span>
    </a>
  );
}

export default async function Writing() {
  const posts = await getMediumPosts(writingPosts, 3);

  return (
    <section
      id="writing"
      className="mx-auto max-w-[1280px] px-5 pb-10 pt-[88px] md:px-10 md:pt-[120px]"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">05 — Writing</p>
          <h2
            className="reveal mt-4 font-display font-extrabold leading-[0.92] tracking-[-0.05em]"
            style={{ fontSize: "clamp(44px, 6vw, 88px)" }}
          >
            Notes from the{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
              trenches.
            </span>
          </h2>
        </div>
        <a
          href="https://medium.com/@vaheedsk36"
          target="_blank"
          rel="noopener noreferrer"
          className="btn inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-line-2 px-[22px] text-sm font-semibold text-fg"
        >
          All posts on Medium
          <ArrowUpRight size={14} />
        </a>
      </div>

      {posts.length === 0 ? (
        <p className="text-muted">No posts to show right now.</p>
      ) : (
        <div className="grid gap-5" style={GRID}>
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </section>
  );
}
