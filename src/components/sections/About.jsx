import { about, stack } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto flex max-w-[1280px] flex-wrap gap-14 px-5 pb-10 pt-[88px] md:px-10 md:pt-[120px]"
    >
      <div className="reveal flex-[1_1_300px]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">04 — About</p>
        <h2
          className="mt-4 font-display font-extrabold leading-[0.95] tracking-[-0.05em]"
          style={{ fontSize: "clamp(40px, 5vw, 72px)" }}
        >
          Build it.
          <br />
          <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
            Ship
          </span>{" "}
          it.
        </h2>
      </div>

      <div className="reveal min-w-0 flex-[2_1_340px]">
        <p className="leading-[1.5]" style={{ fontSize: "clamp(18px, 2.2vw, 22px)" }}>
          {about[0]}
        </p>
        <p className="mt-5 text-base leading-[1.65] text-muted">{about[1]}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {stack.reachFor.map((chip) => (
            <span
              key={chip}
              className="chip rounded-full border border-line-2 px-3.5 py-2 text-[13px]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
