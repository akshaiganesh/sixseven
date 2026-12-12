import Image from "next/image";
import Link from "next/link";
import { DEMO_COLLECTIONS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

const COLLECTION_IMAGE_MAP = {
  "court-essentials": EDITORIAL_IMAGES.categoryCourtAj1,
  "daily-rotation": EDITORIAL_IMAGES.categoryDailyDunkPanda,
  "archival-runners": EDITORIAL_IMAGES.categoryRunnersSilver,
} as const;

export function CategoryStripSection() {
  return (
    <section
      aria-label="Sneaker collections strip"
      className="bg-bg px-[5px] pb-2 pt-[9px]"
    >
      <div className="grid grid-cols-3 gap-[5px]">
        {DEMO_COLLECTIONS.map((col) => {
          const image =
            COLLECTION_IMAGE_MAP[
              col.slug as keyof typeof COLLECTION_IMAGE_MAP
            ];
          const count = DEMO_SNEAKERS.filter((item) =>
            item.collectionSlugs.includes(col.slug),
          ).length;

          return (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-ink"
            >
              <div className="relative h-[132px] w-full overflow-hidden rounded-none bg-black sm:h-[210px] lg:h-[272px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="33vw"
                  style={{ objectPosition: image.objectPosition }}
                  className="origin-top-left scale-[1.07] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.12]"
                />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2 px-0.5">
                <h2 className="text-[9px] font-bold uppercase tracking-[0.04em] text-ink sm:text-[10.5px]">
                  {col.title}
                </h2>
                <span className="hidden text-[10px] font-medium text-ink-subtle tabular-nums sm:inline">
                  {count} PAIRS
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
