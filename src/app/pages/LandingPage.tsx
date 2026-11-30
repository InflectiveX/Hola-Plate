import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { Portal } from "../types";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { AMBER } from "../components/landing/tokens";
import { scrollToSection } from "../components/landing/scrollToSection";
import { IntroSplash } from "../components/landing/organisms/IntroSplash";
import { LandingNavbar } from "../components/landing/organisms/LandingNavbar";
import { HeroSection } from "../components/landing/organisms/HeroSection";
import { MarqueeSection } from "../components/landing/organisms/MarqueeSection";
import { PlatformSection } from "../components/landing/organisms/PlatformSection";
import { FeatureGallery } from "../components/landing/organisms/FeatureGallery";
import { ProductsSection } from "../components/landing/organisms/ProductsSection";
import { WorkflowSection } from "../components/landing/organisms/WorkflowSection";
import { PricingSection } from "../components/landing/organisms/PricingSection";
import { TestimonialsSection } from "../components/landing/organisms/TestimonialsSection";
import { FaqSection } from "../components/landing/organisms/FaqSection";
import { FinalCtaSection } from "../components/landing/organisms/FinalCtaSection";
import { LandingFooter } from "../components/landing/organisms/LandingFooter";

// Module-level: the intro plays once per full page load, not on every
// in-app navigation back to "/". A refresh resets it.
let introPlayed = false;

/**
 * Page: composes the landing organisms. Style references: BURGY (hero) and
 * a cinema editorial landing (everything below it).
 */
export function LandingPage({ onPortal }: Readonly<{ onPortal: (p: Portal) => void }>) {
  useSmoothScroll();
  const reduce = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => !introPlayed && !reduce && !window.location.hash);
  const finishIntro = useCallback(() => {
    introPlayed = true;
    setShowIntro(false);
  }, []);

  // The intro always opens on the hero: stop the browser restoring an old scroll position.
  useLayoutEffect(() => {
    if (!showIntro) return;
    const prev = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      window.history.scrollRestoration = prev;
    };
  }, [showIntro]);

  // Deep links like /#pricing: jump once the page is visible.
  useEffect(() => {
    if (showIntro || !window.location.hash) return;
    const t = window.setTimeout(() => scrollToSection(window.location.hash), 150);
    return () => window.clearTimeout(t);
  }, [showIntro]);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    // overflow-x: clip (not hidden) keeps the pinned feature gallery's sticky working
    <div id="top" className="min-h-screen bg-white" style={{ fontFamily: "Outfit, sans-serif", overflowX: "clip" }}>
      <AnimatePresence>{showIntro && <IntroSplash onDone={finishIntro} />}</AnimatePresence>
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left" style={{ scaleX: progress, background: AMBER }} aria-hidden />
      <LandingNavbar onPortal={onPortal} />
      <main>
        <HeroSection onPortal={onPortal} play={!showIntro} />
        <MarqueeSection />
        <PlatformSection onPortal={onPortal} />
        <FeatureGallery />
        <ProductsSection onPortal={onPortal} />
        <WorkflowSection onPortal={onPortal} />
        <PricingSection onPortal={onPortal} />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection onPortal={onPortal} />
      </main>
      <LandingFooter />
    </div>
  );
}
