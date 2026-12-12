import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

export function PhotoHeroBanner() {
  const hero = EDITORIAL_IMAGES.heroNightOllie;

  return (
    <section
      aria-label="CHICKICKS Editorial Photography Hero"
      className="relative h-[calc(100svh-57px)] min-h-[540px] w-full overflow-hidden border-t border-white/15 bg-black"
    >
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: hero.objectPosition }}
        className="origin-top-left scale-[1.07] object-cover"
      />

      {/* Restrained bottom gradient for foreground legibility matching Dankies hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-4 pb-10 text-center sm:pb-14">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/75">
          ISSUE 01 · AFTER-HOURS STREET ARCHIVE
        </p>
        <h1 className="mt-2 font-heading text-[26px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[46px]">
          BUILT FOR CONCRETE &amp; ROTATION
        </h1>

        <Link
          href="/shop"
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-[4px] border border-white bg-white px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-black transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>SHOP SNEAKERS</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
