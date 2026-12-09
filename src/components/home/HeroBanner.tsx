import Image from "next/image";

export function HeroBanner() {
  return (
    <section aria-label="SIX7 Featured Hero" className="relative w-full bg-dark">
      {/* Mobile 9:16 hero */}
      <div className="relative aspect-[9/16] w-full sm:hidden">
        <Image
          src="/images/hero-mobile.png"
          alt="SIX7 sneaker store hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-8 flex justify-center px-4">
          <a
            href="#featured-sneakers"
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-white/25 bg-dark px-6 text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-white hover:text-ink"
          >
            SHOP SNEAKERS
          </a>
        </div>
      </div>

      {/* Desktop & Tablet 16:9 hero */}
      <div className="relative hidden aspect-video max-h-[760px] w-full sm:block">
        <Image
          src="/images/hero-desktop.png"
          alt="SIX7 sneaker store hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-8 flex justify-center px-6 md:bottom-10">
          <a
            href="#featured-sneakers"
            className="inline-flex h-11 items-center justify-center rounded-[6px] border border-white/25 bg-dark px-7 text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-white hover:text-ink"
          >
            SHOP SNEAKERS
          </a>
        </div>
      </div>
    </section>
  );
}
