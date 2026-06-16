import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import ContactFormUI from "../components/contact/ContactFormUI";
import { site } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  IconArrowRight,
  IconInstagram,
  IconLocation,
  IconMessage,
  IconPhone,
  IconWhatsapp,
  IconClock
} from "../components/common/Icons";
import { createGeneralOrderLink } from "../utils/whatsapp";

export default function ContactPage() {
  usePageMeta({
    title: "Contact MORFAL | WhatsApp Formal Shoes Order",
    description:
      "Contact MORFAL for formal shoe availability, size questions, color options, and ordering support."
  });

  return (
    <>
      <PageHeader
        label="Contact MORFAL"
        title="Ask about size, color, price, or product availability"
        description="Contact MORFAL directly through WhatsApp for the fastest response."
      />

      <section className="section-shell pt-8">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="card-premium p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-gold/10 p-3 text-gold">
                  <IconWhatsapp className="h-6 w-6" />
                </div>
                <div>
                  <p className="label-chip">WhatsApp Contact</p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Ask about product availability, size, and color options directly through
                    WhatsApp.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={createGeneralOrderLink()}
                  variant="whatsapp"
                  leadingIcon={<IconWhatsapp className="h-4 w-4" />}
                  trailingIcon={<IconArrowRight className="h-4 w-4" />}
                >
                  Chat on WhatsApp
                </Button>
                <Button to="/faq" variant="outline">
                  Read FAQ
                </Button>
              </div>
            </article>

            <article className="card-premium p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-gold/10 p-3 text-gold">
                  <IconInstagram className="h-6 w-6" />
                </div>
                <div>
                  <p className="label-chip">Instagram Contact</p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Visit the Instagram profile for brand updates, product previews, and
                    styling inspiration.
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <Button href={site.instagramUrl} variant="outline" leadingIcon={<IconInstagram className="h-4 w-4" />}>
                  Visit Instagram
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
            <article className="card-premium overflow-hidden p-6 sm:p-8">
              <p className="label-chip">Store Location</p>
              <div className="mt-5 rounded-[1.5rem] border border-beige bg-[linear-gradient(135deg,rgba(17,17,17,0.94),rgba(59,42,26,0.94))] p-6 text-ivory">
                <div className="flex items-start gap-3">
                  <IconLocation className="mt-1 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-xl font-semibold">{site.location}</p>
                    <p className="mt-2 text-sm leading-7 text-ivory/70">
                      This is a static placeholder location for the frontend-only store
                      presentation.
                    </p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-gold">Phone</p>
                    <p className="mt-2 text-sm text-ivory/80">+62 812-3456-7890</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-gold">WhatsApp</p>
                    <p className="mt-2 text-sm text-ivory/80">Direct order support</p>
                  </div>
                </div>
              </div>
            </article>

            <article className="card-premium p-6 sm:p-8">
              <p className="label-chip">Opening Hours</p>
              <div className="mt-5 space-y-4">
                {site.openingHours.map((entry) => (
                  <div key={entry.day} className="flex items-center justify-between gap-3 rounded-2xl bg-sand px-4 py-3">
                    <div className="flex items-center gap-3">
                      <IconClock className="h-4 w-4 text-gold" />
                      <span className="font-medium text-charcoal">{entry.day}</span>
                    </div>
                    <span className="text-sm text-muted">{entry.time}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
            <article className="card-premium p-6 sm:p-8">
              <p className="label-chip">Quick Questions</p>
              <h2 className="mt-5 text-3xl text-ink">Need a simple answer before ordering?</h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Use the FAQ page for ordering, size, color, and payment placeholders. The
                contact form is only a visual demo.
              </p>
              <div className="mt-6">
                <Button to="/faq" trailingIcon={<IconArrowRight className="h-4 w-4" />}>
                  Read FAQ
                </Button>
              </div>
            </article>

            <ContactFormUI />
          </div>
        </Container>
      </section>
    </>
  );
}
