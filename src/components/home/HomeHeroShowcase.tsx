"use client";

import { useCallback, useEffect, useRef } from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { PhotoHeroBanner } from "@/components/home/PhotoHeroBanner";

export function HomeHeroShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const asciiStageRef = useRef<HTMLDivElement | null>(null);
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const asciiInnerRef = useRef<HTMLDivElement | null>(null);
  const asciiScrimRef = useRef<HTMLDivElement | null>(null);
  const nextLandingRef = useRef<HTMLDivElement | null>(null);
  const animRafRef = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let scrollRaf: number | null = null;

    const updateParallax = () => {
      scrollRaf = null;
      const stage = asciiStageRef.current;
      const spacer = spacerRef.current;
      const inner = asciiInnerRef.current;
      const scrim = asciiScrimRef.current;
      if (!stage || !inner || !scrim) return;

      const stageH = Math.max(spacer?.offsetHeight ?? stage.offsetHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / stageH, 0), 1);

      if (progress >= 1) {
        stage.style.visibility = "hidden";
        stage.style.pointerEvents = "none";
      } else {
        stage.style.visibility = "visible";
        stage.style.pointerEvents = "auto";
      }

      if (!reducedMotion) {
        inner.style.transform = `scale(${1 - progress * 0.045}) translate3d(0, ${-progress * 20}px, 0)`;
        scrim.style.opacity = String(progress * 0.55);
      }
    };

    const onScrollOrResize = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (scrollRaf !== null) {
        window.cancelAnimationFrame(scrollRaf);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current);
      }
    };
  }, []);

  const handleSmoothOverlap = useCallback(() => {
    const nextEl = nextLandingRef.current;
    if (!nextEl) return;

    const headerEl = document.querySelector<HTMLElement>("[data-site-header]");
    const headerH = headerEl ? headerEl.getBoundingClientRect().height : 57;
    const targetY = Math.max(
      0,
      Math.round(nextEl.getBoundingClientRect().top + window.scrollY - headerH),
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
      return;
    }

    if (animRafRef.current !== null) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }

    const startY = window.scrollY;
    const delta = targetY - startY;
    if (Math.abs(delta) < 2) return;

    const duration = 820;
    const startTime = performance.now();

    const cancelManual = () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current);
        animRafRef.current = null;
      }
      window.removeEventListener("wheel", cancelManual);
      window.removeEventListener("touchstart", cancelManual);
    };

    window.addEventListener("wheel", cancelManual, { passive: true });
    window.addEventListener("touchstart", cancelManual, { passive: true });

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);

      window.scrollTo({
        top: startY + delta * ease,
        behavior: "instant" as ScrollBehavior,
      });

      if (t < 1) {
        animRafRef.current = window.requestAnimationFrame(step);
      } else {
        animRafRef.current = null;
        window.removeEventListener("wheel", cancelManual);
        window.removeEventListener("touchstart", cancelManual);
      }
    };

    animRafRef.current = window.requestAnimationFrame(step);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Layer 0: Viewport-locked fixed ASCII landing stage */}
      <div
        ref={asciiStageRef}
        data-ascii-curtain-stage="true"
        style={{ top: "57px" }}
        className="fixed inset-x-0 z-0 h-[calc(100svh-57px)] min-h-[480px] w-full overflow-hidden bg-[#06070c]"
      >
        <div
          ref={asciiInnerRef}
          className="h-full w-full origin-center will-change-transform"
        >
          <HeroBanner onShopClick={handleSmoothOverlap} />
        </div>
        <div
          ref={asciiScrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0 will-change-[opacity]"
        />
      </div>

      {/* Transparent in-flow spacer preserving exact first-viewport scroll travel */}
      <div
        ref={spacerRef}
        aria-hidden="true"
        className="pointer-events-none h-[calc(100svh-57px)] min-h-[480px] w-full"
      />

      {/* Layer 1: Rising curtain for the next landing page */}
      <div
        id="next-landing"
        ref={nextLandingRef}
        className="relative z-10 bg-bg shadow-[0_-28px_72px_rgba(0,0,0,0.72)]"
      >
        <PhotoHeroBanner />
      </div>
    </div>
  );
}
