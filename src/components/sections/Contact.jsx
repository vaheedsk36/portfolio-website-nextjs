import { socials } from "@/data/site";
import EmailButton from "../EmailButton";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1280px] px-5 pb-14 pt-[88px] md:px-10 md:pt-[120px]"
    >
      <div
        className="box reveal relative overflow-hidden rounded-[40px] border border-line bg-surface"
        style={{ padding: "clamp(40px, 6vw, 88px)" }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">06 — Contact</p>
        <h2
          className="mt-5 max-w-[980px] font-display font-extrabold leading-[0.88] tracking-[-0.055em]"
          style={{ fontSize: "clamp(52px, 8vw, 128px)" }}
        >
          Got something{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
            interesting
          </span>{" "}
          in motion?
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <EmailButton />
          <p className="text-[15px] text-muted">Hyderabad, India · Replies within a day.</p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2.5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn inline-flex min-h-[44px] items-center rounded-full border border-line-2 px-5 text-sm font-semibold text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
