import React from "react";
import type { Testimonial } from "../data";
import { InitialsAvatar } from "../atoms/InitialsAvatar";
import { DISPLAY, RED } from "../tokens";

/** Molecule: pull quote with a red rule (cinema reference). */
export function TestimonialCard({ name, role, quote, metric, initials }: Readonly<Testimonial>) {
  return (
    <figure className="flex h-full flex-col border-l-4 pl-6" style={{ borderColor: RED }}>
      <blockquote className="flex-1 text-2xl uppercase leading-tight text-stone-900" style={{ fontFamily: DISPLAY }}>
        “{quote}”
      </blockquote>
      <div className="mt-6 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold" style={{ background: "rgba(185,28,28,0.08)", color: RED }}>
        {metric}
      </div>
      <figcaption className="mt-5 flex items-center gap-3">
        <InitialsAvatar initials={initials} />
        <div>
          <div className="text-sm font-semibold text-stone-900">{name}</div>
          <div className="text-xs text-stone-500">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
