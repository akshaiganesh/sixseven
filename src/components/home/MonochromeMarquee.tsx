const MARQUEE_PHRASES = [
  "CHICKICKS® SNEAKER ARCHIVE",
  "CURATED DAILY ROTATION",
  "WHATSAPP CONCIERGE ORDERING",
  "UK 6 – UK 12 SIZING",
  "DEVELOPMENT DEMO PREVIEW",
];

export function MonochromeMarquee() {
  const repeated = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <section
      aria-label="Store highlights marquee"
      className="overflow-hidden bg-dark py-3.5 text-white"
    >
      <div className="editorial-marquee-track flex w-max items-center whitespace-nowrap">
        {repeated.map((phrase, index) => (
          <span
            key={`${phrase}-${index}`}
            className="inline-flex items-center text-[10.5px] font-bold uppercase tracking-[0.14em] text-white"
          >
            <span className="px-6">{phrase}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
