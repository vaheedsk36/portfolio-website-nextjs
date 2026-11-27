import { selectedWork } from "@/data/site";

const GRID = { gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" };

function WorkCard({ project }) {
  const { number, year, title, blurb, points, stack, highlight } = project;
  return (
    <article
      className="card lift reveal flex flex-col gap-[18px] rounded-[28px] bg-surface p-7 text-fg md:p-9"
      style={{ border: `1.5px solid ${highlight ? "var(--color-accent)" : "var(--color-line)"}` }}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em] text-muted">
        <span>
          {number} · {year}
        </span>
        <span
          className="rounded-full px-2.5 py-1"
          style={{
            border: `1px solid ${highlight ? "var(--color-accent)" : "var(--color-muted)"}`,
            color: highlight ? "var(--color-accent)" : "var(--color-muted)",
          }}
        >
          NDA
        </span>
      </div>

      <h3 className="font-display text-[28px] font-bold leading-[1.02] tracking-[-0.035em] md:text-[32px]">
        {title}
      </h3>

      <p className="flex-grow text-[15px] leading-[1.6] text-muted">{blurb}</p>

      {points?.length > 0 && (
        <ul className="flex flex-col gap-2">
          {points.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm leading-[1.45]">
              <span aria-hidden="true" className="flex-none font-mono text-accent">
                →
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="font-mono text-xs font-medium text-accent">{stack.join(" · ")}</p>
    </article>
  );
}

export default function SelectedWork() {
  const sorted = [...selectedWork]
    .sort((a, b) => b.end - a.end || b.start - a.start)
    .map((p, i) => ({ ...p, number: String(i + 1).padStart(2, "0") }));

  const highlighted = sorted.filter((p) => p.highlight);
  const others = sorted.filter((p) => !p.highlight);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1280px] px-5 pb-10 pt-[88px] md:px-10 md:pb-10 md:pt-[140px]"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            01 — Selected work
          </p>
          <h2
            className="reveal mt-4 font-display font-extrabold leading-[0.92] tracking-[-0.05em]"
            style={{ fontSize: "clamp(44px, 6vw, 88px)" }}
          >
            Things I&rsquo;ve{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
              shipped.
            </span>
          </h2>
        </div>
        <p className="max-w-[360px] text-[15px] leading-[1.6] text-muted">
          Most of my best work lives behind enterprise logins — happy to walk through it on a call.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {highlighted.length > 0 && (
          <div className="grid gap-5" style={GRID}>
            {highlighted.map((p) => (
              <WorkCard key={p.slug} project={p} />
            ))}
          </div>
        )}
        {others.length > 0 && (
          <div className="grid gap-5" style={GRID}>
            {others.map((p) => (
              <WorkCard key={p.slug} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
