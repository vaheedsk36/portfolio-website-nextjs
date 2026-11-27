"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { site } from "@/data/site";
import { ArrowUpRight } from "./Glyphs";

export default function EmailButton() {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#D4FF3A", "#F2EFE8"],
      disableForReducedMotion: true,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Copy email address ${site.email}`}
      className="btn mail inline-flex min-h-[64px] w-full items-center justify-between gap-3.5 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink sm:w-auto sm:justify-start sm:px-[30px] sm:text-lg"
    >
      {copied ? "Copied to clipboard!" : site.email}
      <ArrowUpRight size={18} />
    </button>
  );
}
