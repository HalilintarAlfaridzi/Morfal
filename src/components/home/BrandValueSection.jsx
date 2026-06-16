import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { IconArrowRight, IconCheck } from "../common/Icons";
import { createGeneralOrderLink } from "../../utils/whatsapp";

export default function BrandValueSection({ featuredProduct, values }) {
  return (
    <section className="section-shell pt-0">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr] lg:items-stretch">
          <div className="card-premium overflow-hidden p-6 sm:p-8 lg:p-10">
            <SectionTitle
              label="Brand Value"
              title="Minimal, mature, and built for formal occasions"
              description="MORFAL focuses on presentation quality, comfort, and an ordering experience that feels direct and trustworthy."
            />

            <div className="mt-8 space-y-4">
              {[
                "Professional appearance that works with suits, uniforms, and office attire.",
                "Clear product information so visitors can decide quickly.",
                "Direct WhatsApp ordering without cart or checkout friction."
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-sand px-4 py-3">
                  <span className="mt-0.5 rounded-full bg-gold/10 p-1.5 text-gold">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-7 text-charcoal">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                href={createGeneralOrderLink()}
                variant="outline"
                trailingIcon={<IconArrowRight className="h-4 w-4" />}
              >
                Ask About the Collection
              </Button>
            </div>
          </div>

          <div className="card-dark relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(176,141,87,0.2),_transparent_36%)]" />
            <div className="relative grid h-full gap-6">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="h-[360px] w-full object-cover"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {values.slice(0, 4).map((value) => (
                  <div
                    key={value.id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-gold">{value.title}</p>
                    <p className="mt-2 text-sm leading-7 text-ivory/75">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
