import { experience } from "@/data/site";

function Role({ role }) {
  const { title, period, summary, current } = role;
  return (
    <div className="row relative">
      <span
        aria-hidden="true"
        className="absolute left-[-38px] top-2 box-border h-[13px] w-[13px] rounded-full border-2"
        style={{
          background: current ? "var(--color-accent)" : "var(--color-bg)",
          borderColor: current ? "var(--color-accent)" : "var(--color-line-2)",
          boxShadow: "0 0 0 5px var(--color-bg)",
        }}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
        <h4
          className="font-display font-bold tracking-[-0.03em]"
          style={{ fontSize: "clamp(20px, 2.4vw, 26px)" }}
        >
          {title}
        </h4>
        <p
          className="font-mono text-[13px]"
          style={{ color: current ? "var(--color-accent)" : "var(--color-muted)" }}
        >
          {period}
        </p>
      </div>
      <p className="mt-2 max-w-[760px] text-[15px] leading-[1.6] text-muted">{summary}</p>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] px-5 pb-10 pt-[88px] md:px-10 md:pt-[120px]"
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">03 — Experience</p>
      <h2
        className="reveal mb-12 mt-4 font-display font-extrabold leading-[0.92] tracking-[-0.05em]"
        style={{ fontSize: "clamp(44px, 6vw, 88px)" }}
      >
        Where I&rsquo;ve{" "}
        <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">built.</span>
      </h2>

      <div className="border-t border-line">
        {experience.map((company) => (
          <div key={company.company} className="reveal border-b border-line py-9">
            <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3
                className="font-display font-extrabold tracking-[-0.04em]"
                style={{ fontSize: "clamp(30px, 3.6vw, 44px)" }}
              >
                {company.company}{" "}
                <span className="font-sans text-[15px] font-medium tracking-normal text-muted">
                  · {company.location}
                </span>
              </h3>
              <p className="font-mono text-[13px] text-muted">{company.period}</p>
            </div>
            <div className="ml-1.5 flex flex-col gap-7 border-l-[1.5px] border-line-2 pl-[30px]">
              {company.roles.map((role) => (
                <Role key={role.title} role={role} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
