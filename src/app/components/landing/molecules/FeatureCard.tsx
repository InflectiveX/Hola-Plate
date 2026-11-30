import React from "react";
import type { FeatureTone, GalleryFeature } from "../data";
import { arCardPhoto } from "../data";
import { AMBER, BONE, DISPLAY, INK, RED, pad2, redField } from "../tokens";
import { FeatureVisual } from "./FeatureVisual";

type Props = GalleryFeature & { index: number };

const tones: Record<FeatureTone, { background: string; text: string; muted: string; rule: string; chip: string }> = {
  red: { background: redField("30% 20%"), text: "text-white", muted: "text-white/70", rule: "#fff", chip: "bg-white/15 text-white" },
  bone: { background: BONE, text: "text-stone-900", muted: "text-stone-600", rule: RED, chip: "bg-white text-[#B91C1C]" },
  photo: {
    background: `linear-gradient(180deg, rgba(20,17,16,0.15) 0%, rgba(20,17,16,0.55) 55%, rgba(20,17,16,0.95) 100%), url("${arCardPhoto}") center/cover`,
    text: "text-white",
    muted: "text-white/70",
    rule: "#fff",
    chip: "bg-white/15 text-white backdrop-blur",
  },
  ink: { background: `radial-gradient(90% 60% at 50% 30%, rgba(220,38,38,0.25), transparent 70%), #1E1A18`, text: "text-white", muted: "text-white/60", rule: RED, chip: "bg-white/10 text-white" },
  amber: { background: `linear-gradient(160deg, #F59E0B, ${AMBER} 50%, #92400E)`, text: "text-white", muted: "text-white/75", rule: INK, chip: "bg-black/15 text-white" },
};

/** Molecule: tall feature card — tone background, animated visual, copy. */
export function FeatureCard({ id, tone, icon: Icon, label, desc, index }: Readonly<Props>) {
  const t = tones[tone];
  return (
    <article
      className={`relative flex h-[62vh] min-h-[440px] w-[80vw] flex-col overflow-hidden rounded-[2rem] p-7 shadow-2xl sm:w-[440px] ${t.text}`}
      style={{ background: t.background }}
    >
      <div
        className="pointer-events-none absolute -right-4 -top-8 select-none opacity-[0.08]"
        style={{ fontFamily: DISPLAY, fontSize: "12rem", lineHeight: 1 }}
        aria-hidden
      >
        {pad2(index + 1)}
      </div>

      <div className={`relative inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${t.chip}`}>
        <Icon size={14} />
        {pad2(index + 1)}
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4" aria-hidden>
        <FeatureVisual id={id} />
      </div>

      <div className="relative">
        <div className="mb-4 h-0.5 w-12" style={{ background: t.rule }} />
        <h3 className="text-3xl uppercase" style={{ fontFamily: DISPLAY }}>
          {label}
        </h3>
        <p className={`mt-2 max-w-xs text-sm leading-relaxed ${t.muted}`}>{desc}</p>
      </div>
    </article>
  );
}
