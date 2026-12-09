import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroBanner() {
  return (
    <section aria-label="SIX7 Featured Hero" className="relative w-full bg-dark">
      {/* Mobile 9:14 hero */}
      <div className="relative aspect-[9/14] max-h-[560px] w-full sm:hidden">
        <Image
          src="/images/hero-mobile.png"
          alt="SIX7 sneaker boutique hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-7 flex justify-center px-4">
          <Link
            href="/sneakers"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-white/15 bg-dark px-6 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
          >
            <span>SHOP SNEAKERS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Desktop & Tablet widescreen hero */}
      <div className="relative hidden aspect-[16/8.4] max-h-[640px] w-full sm:block">
        <Image
          src="/images/hero-desktop.png"
          alt="SIX7 sneaker boutique hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-7 flex justify-center px-6 md:bottom-9">
          <Link
            href="/sneakers"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-white/15 bg-dark px-6 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
          >
            <span>SHOP SNEAKERS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
