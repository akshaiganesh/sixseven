"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: "fade-up" | "text" | "scale";
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      el.classList.add("dk-reveal--visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("dk-reveal--visible");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === "text"
      ? "dk-reveal--text"
      : variant === "scale"
        ? "dk-reveal--scale"
        : "dk-reveal";

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${variantClass} ${className}`}
    >
      {children}
    </div>
  );
}
