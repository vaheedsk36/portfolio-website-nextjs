import Image from "next/image";
import { site, heroInfo } from "@/data/site";
import { ArrowRight, ArrowUpRight } from "../Glyphs";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-5 pb-16 pt-6 md:px-10 md:pb-24 md:pt-14"
    >
      {/* Left column */}
      <div className="min-w-0 flex-[999_1_600px]">
        <div className="rise d1 inline-flex items-center gap-2.5 rounded-full border border-line py-2 pl-3 pr-4 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          <span className="dot h-[9px] w-[9px] rounded-full bg-accent" />
          {site.pillStatus}
        </div>

        <h1
          className="rise d2 mt-7 font-display font-extrabold leading-[0.88] tracking-[-0.055em]"
          style={{ fontSize: "clamp(56px, 9vw, 140px)" }}
        >
          Masood
          <br />
          Akhtar{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
            Vaheed.
          </span>
        </h1>

        <p className="rise d3 mt-8 max-w-[620px] text-[17px] leading-[1.55] text-muted md:text-xl">
          Full-stack engineer with 4+ years shipping production platforms — new product features,
          fast APIs and <strong className="font-semibold text-fg">AI-powered analytics</strong> —
          built, deployed and released end to end.
        </p>

        <div className="rise d4 mt-10 flex flex-wrap gap-3.5">
          <a
            href="#work"
            className="btn inline-flex min-h-[56px] basis-full items-center justify-center gap-3 rounded-full bg-fg px-7 text-base font-semibold text-ink sm:basis-auto"
          >
            See the work
            <ArrowRight size={18} />
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex min-h-[56px] basis-full items-center justify-center rounded-full border-[1.5px] border-line-2 px-7 text-base font-medium text-fg sm:basis-auto"
          >
            Download CV
          </a>
        </div>

        <div
          className="rise d5 mt-14 grid max-w-[720px] border-t border-line"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}
        >
          {heroInfo.map((item) => (
            <div key={item.label} className="pr-5 pt-[18px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 text-sm">
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {item.value} {item.suffix}
                  </a>
                ) : (
                  item.value
                )}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Portrait */}
      <div className="flex flex-[1_1_300px] justify-center py-6">
        <div className="relative w-full max-w-[380px]">
          <div className="slab absolute left-3 -right-1.5 top-3 -bottom-3 rounded-[28px] bg-accent md:left-[14px] md:-right-[14px] md:top-[18px] md:-bottom-[18px]" />
          <div className="portrait relative overflow-hidden rounded-[28px] border-2 border-bg bg-surface">
            <Image
              src={site.portrait}
              alt="Portrait of Masood Akhtar Vaheed"
              width={800}
              height={1000}
              priority
              sizes="(max-width: 760px) 90vw, 380px"
              className="block aspect-[4/5] w-full object-cover"
              style={{ objectPosition: "50% 50%" }}
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-xs uppercase tracking-[0.08em]">
              <span>Hyderabad, IN</span>
              <span className="text-accent">● Available</span>
            </div>
          </div>
          <div className="sticker absolute -bottom-6 -left-2 flex h-24 w-24 items-center justify-center rounded-full bg-fg text-center font-display text-[13px] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink md:-bottom-[30px] md:-left-[30px] md:h-[124px] md:w-[124px] md:text-[17px]">
            Ships
            <br />
            fast,
            <br />
            ships clean
          </div>
        </div>
      </div>
    </section>
  );
}
