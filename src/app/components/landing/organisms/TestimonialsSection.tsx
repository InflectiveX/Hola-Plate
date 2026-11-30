import React from "react";
import { Kicker } from "../atoms/Kicker";
import { Reveal } from "../atoms/Reveal";
import { TestimonialCard } from "../molecules/TestimonialCard";
import { testimonials } from "../data";

/** Organism: three pull-quote testimonials. */
export function TestimonialsSection() {
  return (
    <section className="bg-white px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Kicker>Restaurateurs say</Kicker>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <TestimonialCard {...t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
