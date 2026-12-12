"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  AsciiHeroController,
  SPECIES_LIST,
  type SpeciesKey,
} from "@/components/home/ascii-hero-engine";

interface HeroBannerProps {
  onShopClick?: () => void;
}

export function HeroBanner({ onShopClick }: HeroBannerProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<AsciiHeroController | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [species, setSpecies] = useState<SpeciesKey>("dragons");
  const [thumbStyle, setThumbStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const placeThumb = useCallback((key: SpeciesKey) => {
    const btn = btnRefs.current[key];
    if (!btn) return;
    setThumbStyle({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
      ready: true,
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctrl = new AsciiHeroController(canvas, "dragons");
    controllerRef.current = ctrl;
    ctrl.init();

    return () => {
      ctrl.destroy();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setSpecies(species);
    placeThumb(species);
  }, [species, placeThumb]);

  useEffect(() => {
    const onResize = () => placeThumb(species);
    window.addEventListener("resize", onResize);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => placeThumb(species)).catch(() => {});
    }
    return () => window.removeEventListener("resize", onResize);
  }, [species, placeThumb]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const idx = SPECIES_LIST.findIndex((s) => s.key === species);
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next =
      SPECIES_LIST[(idx + dir + SPECIES_LIST.length) % SPECIES_LIST.length];
    setSpecies(next.key);
    btnRefs.current[next.key]?.focus();
  }

  return (
    <section
      aria-label="CHIC KICKS Featured ASCII Hero"
      className="relative h-[calc(100svh-57px)] min-h-[480px] w-full overflow-hidden bg-[#06070c]"
    >
      {/* Procedural ASCII glyph canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerDown={(e) => {
          controllerRef.current?.handleTap(e.clientX, e.clientY);
        }}
        className="block h-full w-full cursor-crosshair touch-none font-mono"
      />

      {/* Top frosted pill species switcher */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex justify-center px-3 sm:top-5">
        <div
          ref={groupRef}
          role="radiogroup"
          aria-label="Hero artwork"
          onKeyDown={handleKeyDown}
          className="pointer-events-auto relative inline-flex max-w-full flex-wrap items-center justify-center gap-0.5 rounded-[22px] border border-white/15 bg-white/[0.06] p-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md min-[920px]:rounded-full"
        >
          {thumbStyle.ready && (
            <span
              aria-hidden="true"
              style={{
                transform: `translate(${thumbStyle.left}px, ${thumbStyle.top}px)`,
                width: `${thumbStyle.width}px`,
                height: `${thumbStyle.height}px`,
              }}
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(0,0,0,0.2)] transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.3,1.3,0.5,1)]"
            />
          )}

          {SPECIES_LIST.map((item) => {
            const checked = species === item.key;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  btnRefs.current[item.key] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => setSpecies(item.key)}
                className={`relative z-10 inline-flex h-[30px] items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white sm:h-8 sm:gap-[7px] sm:px-3 sm:text-[13px] ${
                  checked
                    ? "text-[#e8ebf7]"
                    : "text-[#e8ebf7]/45 hover:text-[#e8ebf7]/75"
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${item.dotRgb} 50%, white), ${item.dotRgb} 70%)`,
                  }}
                  className="h-[9px] w-[9px] shrink-0 rounded-full"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Centred wordmark + SHOP SNEAKERS CTA */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 pt-12 text-center sm:pt-0">
        <div
          aria-label="CHICKICKS"
          className="inline-flex items-start font-heading text-[44px] font-black italic uppercase leading-none tracking-[-0.045em] text-[#f2f4fc] [text-shadow:0_0_8px_#06070c,0_0_28px_#06070c] sm:text-[68px] md:text-[84px]"
        >
          <span className="inline-block scale-x-[1.06]">CHICKICKS</span>
          <span className="ml-1.5 text-[14px] font-bold not-italic leading-none tracking-normal sm:text-[18px]">
            ®
          </span>
        </div>

        {onShopClick ? (
          <a
            href="#next-landing"
            onClick={(e) => {
              e.preventDefault();
              onShopClick();
            }}
            className="pointer-events-auto mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#e8ebf7] shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.14] hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>SHOP SNEAKERS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href="/shop"
            className="pointer-events-auto mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#e8ebf7] shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.14] hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>SHOP SNEAKERS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Bottom-left scatter/feed hint */}
      <p className="pointer-events-none absolute bottom-3 left-3.5 z-10 select-none font-mono text-[11px] font-semibold tracking-[0.02em] text-[#e8ebf7]/45">
        {species === "turtles" ? "click to feed" : "click to scatter"}
      </p>
    </section>
  );
}
