import { Container } from "@/components/ui/Container";
import { DetailAccordion } from "@/components/product/DetailAccordion";

const FAQ_ITEMS = [
  {
    title: "How does ordering on CHIC KICKS work?",
    content:
      "Browse the sneaker catalogue, select your preferred UK size on the product page, and tap the WhatsApp order button to confirm availability and delivery directly with our team.",
    defaultOpen: true,
  },
  {
    title: "Why is WhatsApp ordering currently unavailable?",
    content:
      "The website is in development preview. Direct WhatsApp ordering will be enabled as soon as the store owner provides the official WhatsApp Business number.",
  },
  {
    title: "Are the displayed sneakers live store inventory?",
    content:
      "No. All sneakers, prices, and sizes currently shown are temporary development demo entries used to test layout, filtering, and navigation.",
  },
  {
    title: "Where can I find shipping and return policies?",
    content:
      "Shipping timelines, QC verification, and return/exchange terms will be published on the Shipping and Returns page once finalized by the store owner.",
  },
];

export function HomeFaqSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="border-t border-border bg-bg py-12 md:py-16"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2
            id="home-faq-heading"
            className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
          >
            Frequently Asked Questions
          </h2>
          <DetailAccordion sections={FAQ_ITEMS} />
        </div>
      </Container>
    </section>
  );
}
