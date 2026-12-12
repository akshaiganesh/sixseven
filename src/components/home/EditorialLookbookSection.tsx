"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

const LOOKBOOK_SLIDES = [
  {
    id: "bowl-session",
    image: EDITORIAL_IMAGES.lookbookBowlSbDunk,
    kicker: "CHICKICKS JOURNAL · ISSUE 01",
    title: "CONCRETE BOWL ROTATION",
    excerpt:
      "Skate-worn low-top silhouettes built for concrete impact and daily rotation across Jaipur and beyond.",
    ctaLabel: "EXPLORE DAILY ROTATION",
    href: "/collections/daily-rotation",
  },
  {
    id: "after-hours",
    image: EDITORIAL_IMAGES.lookbookStairsAj1Low,
    kicker: "CHICKICKS JOURNAL · NIGHT SESSION",
    title: "AFTER-HOURS STREET ARCHIVE",
    excerpt:
      "Crisp low-profile leather colourways shot under raw direct flash on stairwell concrete.",
    ctaLabel: "BROWSE ALL SNEAKERS",
    href: "/sneakers",
  },
  {
    id: "court-heritage",
    image: EDITORIAL_IMAGES.categoryCourtAj1,
    kicker: "CHICKICKS JOURNAL · HERITAGE",
    title: "HIGH-TOP COURT CLASSICS",
    excerpt:
      "Hardwood icons carrying timeless red, black and white blocking straight onto night-session grip.",
    ctaLabel: "EXPLORE COURT ESSENTIALS",
    href: "/collections/court-essentials",
  },
];

export function EditorialLookbookSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  function goPrev() {
    setActiveIndex(
      (prev) => (prev - 1 + LOOKBOOK_SLIDES.length) % LOOKBOOK_SLIDES.length,
    );
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % LOOKBOOK_SLIDES.length);
  }

  return (
    <section
      aria-label="CHICKICKS Editorial Lookbook"
      className="bg-dark py-10 text-white md:py-12"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 pb-5 sm:px-6 xl:px-8">
        <div className="flex items-baseline gap-4">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white sm:text-[12px]">
            CHICKICKS MAG — NIGHT SESSIONS
          </h2>
          <span className="font-mono text-[11px] text-white/55 tabular-nums">
            0{activeIndex + 1} / 0{LOOKBOOK_SLIDES.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous lookbook slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-opacity duration-150 hover:opacity-85"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next lookbook slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-opacity duration-150 hover:opacity-85"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Carousel viewport */}
      <div className="overflow-hidden">
        <div
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          className="flex transition-transform duration-500 ease-out"
        >
          {LOOKBOOK_SLIDES.map((slide) => (
            <div
              key={slide.id}
              className="relative h-[460px] w-full shrink-0 overflow-hidden bg-black sm:h-[580px] lg:h-[680px]"
            >
              <Image
                src={slide.image.src}
                alt={slide.image.alt}
                fill
                sizes="100vw"
                style={{ objectPosition: slide.image.objectPosition }}
                className="origin-top-left scale-[1.07] object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"
              />

              <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-4 pb-8 sm:px-6 sm:pb-12 xl:px-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/65">
                  {slide.kicker}
                </p>
                <h3 className="mt-1.5 font-heading text-[22px] font-black uppercase tracking-[-0.02em] text-white sm:text-[28px]">
                  {slide.title}
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-white/80">
                  {slide.excerpt}
                </p>
                <div className="mt-5">
                  <Link
                    href={slide.href}
                    className="inline-flex h-9 items-center justify-center rounded-[5px] border border-white bg-black px-5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-bg hover:text-black"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
