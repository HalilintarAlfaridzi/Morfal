import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";
import FAQAccordion from "../components/faq/FAQAccordion";
import Button from "../components/common/Button";
import { faqs } from "../data/faqs";
import { usePageMeta } from "../hooks/usePageMeta";
import { IconArrowRight, IconWhatsapp } from "../components/common/Icons";
import { createGeneralOrderLink } from "../utils/whatsapp";

export default function FAQPage() {
  usePageMeta({
    title: "MORFAL FAQ | Ordering, Sizes, Colors, and Delivery",
    description:
      "Find answers about MORFAL ordering, WhatsApp support, availability, sizes, colors, and policy placeholders."
  });

  return (
    <>
      <PageHeader
        label="FAQ"
        title="Answers to common ordering questions"
        description="Use the FAQ accordion for quick guidance, then continue to WhatsApp if you need direct help."
      />

      <section className="section-shell pt-8">
        <Container>
          <div className="card-premium p-6 sm:p-8">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="card-dark overflow-hidden p-8 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="label-chip border-white/15 bg-white/5 text-gold">Need more help?</p>
                <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl">
                  Contact MORFAL directly if you want a faster answer.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-ivory/70 sm:text-base">
                  WhatsApp is the main ordering flow and the fastest way to ask about
                  availability, sizing, and color options.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button
                  href={createGeneralOrderLink()}
                  variant="whatsapp"
                  leadingIcon={<IconWhatsapp className="h-4 w-4" />}
                  trailingIcon={<IconArrowRight className="h-4 w-4" />}
                >
                  WhatsApp Help
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
