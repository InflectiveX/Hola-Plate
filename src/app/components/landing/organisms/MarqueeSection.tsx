import React from "react";
import { MarqueeRow } from "../molecules/MarqueeRow";
import { restaurantTypes } from "../data";

/** Organism: two counter-scrolling, slightly tilted marquee bands. */
export function MarqueeSection() {
  return (
    <section aria-label="Built for every type of restaurant" className="relative -rotate-1 scale-[1.02]">
      <MarqueeRow items={restaurantTypes} dark />
      <MarqueeRow items={restaurantTypes} reverse />
    </section>
  );
}
