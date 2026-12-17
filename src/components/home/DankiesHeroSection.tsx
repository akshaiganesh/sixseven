import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function DankiesHeroSection() {
  return (
    <section
      aria-label="DANKIES Hero"
      className="relative w-full overflow-hidden pt-20 pb-10 sm:pt-24 lg:min-h-[88svh] lg:pt-24 lg:pb-16"
      style={{
        background:
          "linear-gradient(180deg, #0A1119 0%, #0A1119 34%, #213740 54%, #7A99A1 72%, #D9E5E7 87%, #FFFFFF 100%)",
      }}
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Brand Typography & Multi-Brand Positioning */}
          <div className="lg:col-span-6 lg:pb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
              MULTI-BRAND SNEAKER STORE
            </p>

            <h1 className="mt-4 font-wordmark text-[56px] font-black uppercase leading-[0.88] tracking-[-0.045em] text-white sm:text-[78px] xl:text-[104px]">
              DANKIES
            </h1>

            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/80 sm:text-[17px]">
              Curated sneakers across New Balance, Nike, Converse, Adidas, and
              Jordan. Borderless presentation, verified UK sizing, direct
              WhatsApp ordering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/sneakers"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[13.5px] font-semibold text-ink transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>Shop All Sneakers</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="#brands"
                className="inline-flex h-12 items-center rounded-full bg-white/15 px-6 text-[13.5px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                Explore Brands
              </Link>
            </div>
          </div>

          {/* Preserved New Balance Studio Visual with Seamless Edge & Bottom Fade */}
          <div className="relative flex flex-col items-center lg:col-span-6">
            <div
              className="relative w-full max-w-[540px] lg:max-w-[600px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.45) 86%, transparent 100%), linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.45) 86%, transparent 100%), linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, transparent 100%)",
                maskComposite: "intersect",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/nb-2000-pair.jpg"
                alt="New Balance ABZORB 2000 Silver Metallic sneakers suspended in studio lighting"
                className="block h-auto w-full object-contain select-none"
                width={735}
                height={908}
              />
            </div>

            <Link
              href="/sneakers/new-balance-abzorb-2000"
              className="group relative z-20 -mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink"
            >
              <span>Featured · New Balance ABZORB 2000</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
