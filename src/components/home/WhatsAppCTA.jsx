import Container from "../common/Container";
import Button from "../common/Button";
import { IconArrowRight, IconWhatsapp } from "../common/Icons";
import { createGeneralOrderLink } from "../../utils/whatsapp";

export default function WhatsAppCTA() {
  return (
    <section className="section-shell pt-0">
      <Container>
        <div className="card-dark overflow-hidden p-8 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="label-chip border-white/15 bg-white/5 text-gold">
                Need a formal pair?
              </p>
              <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
                Contact MORFAL through WhatsApp for availability, sizes, and color options.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/70 sm:text-base">
                The catalog is designed to guide you from browsing to a direct conversation
                without cart or checkout complexity.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                href={createGeneralOrderLink()}
                variant="whatsapp"
                leadingIcon={<IconWhatsapp className="h-4 w-4" />}
                trailingIcon={<IconArrowRight className="h-4 w-4" />}
              >
                Order via WhatsApp
              </Button>
              <Button to="/products" variant="inverse">
                Browse Products
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
