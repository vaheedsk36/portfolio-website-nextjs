import Image from "next/image";
import { site } from "@/data/site";
import { ArrowUpRight, Lock } from "../Glyphs";

export default function Randomstack() {
  return (
    <section
      id="randomstack"
      className="mx-auto max-w-[1280px] px-5 pb-10 pt-[88px] md:px-10 md:pt-[120px]"
    >
      <div className="box reveal flex flex-wrap items-center gap-12 rounded-[28px] border-[1.5px] border-dashed border-line-2 p-7 md:p-11">
        {/* Text */}
        <div className="min-w-0 flex-[1_1_340px]">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            02 — After hours
          </p>
          <p
            className="mt-3.5 font-display font-extrabold leading-[0.98] tracking-[-0.045em]"
            style={{ fontSize: "clamp(34px, 4vw, 56px)" }}
          >
            I also run{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
              Randomstack.
            </span>
          </p>
          <p className="mt-3.5 max-w-[560px] text-base leading-[1.6] text-muted">
            My independent software studio — small, focused web apps like RentBook (rent &amp;
            tenant tracking) and Astrogolo (AI astrology), designed and shipped solo.
          </p>
          <a
            href={site.randomstack}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-7 inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-[1.5px] border-fg px-6 font-semibold text-fg"
          >
            Visit Randomstack
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Browser-frame screenshot */}
        <div className="min-w-0 flex-[1.5_1_440px]">
          <a
            href={site.randomstack}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the Randomstack website"
            className="shot block overflow-hidden rounded-2xl border border-line-2"
            style={{ background: "#0D0E0E", boxShadow: "0 40px 80px -40px rgba(0,0,0,0.9)" }}
          >
            <div className="flex items-center gap-3.5 border-b border-line bg-surface px-3.5 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-2" />
              </span>
              <span className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-bg px-3 py-1.5 font-mono text-xs text-muted">
                <Lock size={11} />
                apps.randomstack.online
              </span>
              <span className="text-accent">
                <ArrowUpRight size={14} />
              </span>
            </div>
            <Image
              src="/images/randomstack-home.png"
              alt="Randomstack homepage: one builder, a stack of focused tools — with RentBook and Astrogolo cards"
              width={1220}
              height={650}
              sizes="(max-width: 760px) 90vw, 700px"
              className="block w-full object-cover"
              style={{ aspectRatio: "1220 / 650" }}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
