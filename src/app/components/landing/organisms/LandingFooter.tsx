import React from "react";
import { HoloPlateLogo } from "../atoms/HoloPlateLogo";
import { footerLinks, modelCredits, sectionHrefByLabel } from "../data";
import { handleSectionLink } from "../scrollToSection";
import { DISPLAY, INK } from "../tokens";

/** Organism: footer with link columns, oversized wordmark and asset credits. */
export function LandingFooter() {
  return (
    <footer className="px-6 pb-10 pt-16" style={{ background: INK }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid grid-cols-2 gap-10 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <HoloPlateLogo tone="light" size={40} />
            <p className="mt-3 text-sm leading-relaxed text-white/40">The AI-powered restaurant platform for the modern era.</p>
          </div>
          {footerLinks.map(({ title, links }) => (
            <div key={title}>
              <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">{title}</div>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href={sectionHrefByLabel[l] ?? "#"}
                      onClick={handleSectionLink}
                      className="text-sm text-white/40 transition-colors hover:text-white/80"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="select-none overflow-hidden whitespace-nowrap text-center uppercase leading-none text-white/[0.06]"
          style={{ fontFamily: DISPLAY, fontSize: "clamp(4rem, 17vw, 15rem)" }}
          aria-hidden
        >
          HoloPlate
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row">
          <div>© 2025 HoloPlate. All rights reserved.</div>
          <div>Made with ❤️ for restaurants worldwide</div>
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
