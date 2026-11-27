import { toolStrip } from "@/data/site";

export default function ToolStrip() {
  const text = toolStrip.join(" ✶ ") + " ✶ ";

  return (
    <div className="relative overflow-hidden" aria-hidden="true">
      <div
        className="ribbon -rotate-2 overflow-hidden whitespace-nowrap bg-accent text-ink"
        style={{ margin: "0 -40px", padding: "22px 0" }}
      >
        <div className="marq font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[40px]">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
}
