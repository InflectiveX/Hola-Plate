import React from "react";
import { HoloPlateLogo } from "../atoms/HoloPlateLogo";
import { CONTACT_EMAIL } from "@/lib/constants/contact";
import { modelCredits, navLinks } from "../data";
import { handleSectionLink } from "../scrollToSection";
import { DISPLAY, INK } from "../tokens";

/** Organism: footer with section links, contact email, oversized wordmark and asset credits. */
export function LandingFooter() {
  return (
    <footer className="px-6 pb-10 pt-16" style={{ background: INK }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <HoloPlateLogo tone="light" size={40} />
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={handleSectionLink} className="transition-colors hover:text-white/80">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white/80">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div
          className="select-none overflow-hidden whitespace-nowrap text-center uppercase leading-none text-white/[0.06]"
          style={{ fontFamily: DISPLAY, fontSize: "clamp(4rem, 17vw, 15rem)" }}
          aria-hidden
        >
          HoloPlate
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row">
          <div>© {new Date().getFullYear()} HoloPlate. All rights reserved.</div>
          <div>
            Powered by{" "}
            <a href="https://inflectivex.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/50 transition-colors hover:text-white/80">
              InflectiveX
            </a>
          </div>
        </div>

        <div className="mt-4 text-center text-[11px] text-white/25">
          {modelCredits.map((c) => (
            <p key={c.url}>
              3D model “
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-white/50">
                {c.work}
              </a>
              ” by {c.author}, licensed under{" "}
              <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white/50">
                {c.license}
              </a>
              .
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
