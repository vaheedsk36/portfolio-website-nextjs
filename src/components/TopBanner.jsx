import { site } from "@/data/site";
import { ArrowUpRight, RandomstackLogo } from "./Glyphs";

export default function TopBanner() {
  return (
    <a
      className="topbar flex flex-wrap items-center justify-center gap-x-[14px] gap-y-2 min-h-[44px] px-5 py-2.5 bg-surface border-b border-line text-fg text-sm text-center"
      href={site.randomstack}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="inline-flex items-center gap-2 px-2.5 py-[3px] rounded-full bg-accent text-ink font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
        <span className="dot w-1.5 h-1.5 rounded-full bg-ink" />
        Now live
      </span>
      <span className="inline-flex items-center gap-2">
        <RandomstackLogo />
        <span>
          I&rsquo;m building <strong className="font-bold">Randomstack</strong> — focused web apps
          like RentBook &amp; Astrogolo.
        </span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
        Take a look
        <ArrowUpRight size={14} strokeWidth={2.4} className="tb-arrow" />
      </span>
    </a>
  );
}
