import { Container } from "@/components/ui/Container";

const FAQS = [
  {
    q: "How do I place a sneaker order on CHICKICKS?",
    a: "Select your sneaker and UK size, add it to your cart (or tap Order on WhatsApp directly on the product page), and open your prepared WhatsApp enquiry so our team can confirm live availability before payment.",
  },
  {
    q: "Are the listed sneakers and prices currently live inventory?",
    a: "No. This version uses clearly marked development demo sneakers and INR sample prices so you can test filtering, sizing, cart drawer interactions, and WhatsApp enquiry formatting before real store stock is loaded.",
  },
  {
    q: "Which UK sizes can I browse?",
    a: "Demo sizing spans UK 6 through UK 12 across Nike, Jordan, Adidas, New Balance, ASICS, and Vans silhouettes. Unavailable sizes are clearly crossed out on product pages.",
  },
  {
    q: "Can I add multiple pairs to one WhatsApp enquiry?",
    a: "Yes. Use the Quick-Add bag icon on cards or Add to Cart on any product page. Your cart persists in your browser and combines every pair, UK size, and quantity into one formatted enquiry message.",
  },
  {
    q: "How do shipping timelines and size exchanges work?",
    a: "Detailed shipping schedules and return rules are listed on our Policies page and confirmed per order directly with the store team prior to dispatch.",
  },
];

export function StoreFaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-bg py-12 text-ink md:py-16"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-[16px] font-bold uppercase tracking-[-0.01em] text-ink sm:text-[18px]"
          >
            CHICKICKS® — Curated Sneaker Archive &amp; Concierge Ordering.
          </h2>
          <p className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
            Built around quiet typography, full-frame street photography, and a
            streamlined WhatsApp enquiry flow instead of bloated checkout
            forms.
          </p>
        </div>

        <div className="mt-8 border-t border-black/15">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group border-b border-black/15 py-3.5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[12px] font-bold uppercase tracking-[0.04em] text-ink sm:text-[13px]">
                <span>{item.q}</span>
                <span className="text-[16px] font-normal leading-none group-open:hidden">
                  +
                </span>
                <span className="hidden text-[16px] font-normal leading-none group-open:inline">
                  −
                </span>
              </summary>
              <div className="mt-3 rounded-[4px] bg-white p-4 text-[13px] leading-relaxed text-ink-muted">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
