import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

const EDITORIAL_BRANDS = [
  { label: "NIKE", brand: "Nike", style: "font-black italic tracking-tighter" },
  { label: "adidas", brand: "Adidas", style: "font-bold tracking-tight" },
  { label: "VANS.", brand: "Vans", style: "font-black tracking-tight" },
  { label: "NB", brand: "New Balance", style: "font-black italic tracking-tighter" },
];

export function EditorialSection() {
  return (
    <section
      aria-labelledby="editorial-heading"
      className="bg-bg py-12 md:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1
              id="editorial-heading"
              className="font-heading text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[44px] xl:text-[50px]"
            >
              <span className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <span>Not</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-[40px] w-[84px] items-center justify-center rounded-full bg-[#141414] px-2 ring-2 ring-lime sm:h-[48px] sm:w-[104px]"
                >
                  <SneakerPlaceholder compact />
                </span>
                <span>Just For</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-[40px] w-[84px] items-center justify-center rounded-full bg-[#141414] px-2 shadow-[3px_3px_0px_#effb0a] sm:h-[48px] sm:w-[104px]"
                >
                  <SneakerPlaceholder angle="pair" compact />
                </span>
              </span>
              <span className="mt-1 block">Street Anymore</span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <div className="mb-5 flex flex-wrap items-center gap-7 sm:gap-9">
              {EDITORIAL_BRANDS.map((item) => (
                <Link
                  key={item.brand}
                  href={`/sneakers?brand=${encodeURIComponent(item.brand)}`}
                  className={`text-[18px] text-[#9CA3AF] transition-colors duration-150 hover:text-ink ${item.style}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <p className="max-w-[420px] text-[13.5px] leading-[1.6] text-ink-muted">
              Sneakers are more than just shoes — they’re culture, style and
              everyday uniform. From timeless classics to new-age drops, CHIC
              KICKS brings you a curated selection of the world’s most iconic
              sneakers.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
