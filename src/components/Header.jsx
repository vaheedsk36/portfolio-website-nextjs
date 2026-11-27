"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./Glyphs";

const pillLinks = [
  { label: "Work", id: "work" },
  { label: "Randomstack", id: "randomstack" },
  { label: "Experience", id: "experience" },
  { label: "Writing", id: "writing" },
  { label: "About", id: "about" },
];

export default function Header() {
  const [active, setActive] = useState("work");

  useEffect(() => {
    const sections = pillLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-10 md:py-7">
      <a
        href="#top"
        className="font-display text-[28px] font-extrabold tracking-[-0.04em] text-fg"
        aria-label="Home"
      >
        mav<span className="text-accent">.</span>
      </a>

      <nav
        aria-label="Primary"
        className="nav order-3 flex w-full min-w-0 flex-nowrap gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:order-none md:w-auto md:flex-wrap md:overflow-visible"
      >
        {pillLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            aria-current={active === l.id ? "true" : undefined}
            className={cn(
              "whitespace-nowrap rounded-full px-[18px] py-2.5 text-sm transition-colors",
              active === l.id
                ? "bg-fg font-semibold text-ink"
                : "text-fg hover:text-accent"
            )}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="btn inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-accent px-[22px] text-sm font-bold text-ink"
      >
        Let&rsquo;s talk
        <ArrowUpRight size={16} />
      </a>
    </header>
  );
}
