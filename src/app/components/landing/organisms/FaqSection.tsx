import React, { useState } from "react";
import { DisplayHeading } from "../atoms/DisplayHeading";
import { Kicker } from "../atoms/Kicker";
import { Reveal } from "../atoms/Reveal";
import { FaqItem } from "../molecules/FaqItem";
import { faqs } from "../data";
import { BONE } from "../tokens";

/** Organism: two-column FAQ accordion. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="px-6 py-28" style={{ background: BONE }}>
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Kicker>FAQ</Kicker>
          <DisplayHeading className="mt-5 text-stone-900" size="clamp(2.5rem, 5vw, 4rem)">
            Questions,
            <br />
            answered.
          </DisplayHeading>
        </Reveal>
        <div className="divide-y divide-stone-300 border-y border-stone-300">
          {faqs.map(({ q, a }, i) => (
            <Reveal key={q} delay={i * 0.05} y={20}>
              <FaqItem q={q} a={a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
