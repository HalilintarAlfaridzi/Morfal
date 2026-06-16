import Container from "../common/Container";
import Button from "../common/Button";
import {
  IconArrowRight,
  IconCheck,
  IconShield,
  IconSparkle,
  IconWhatsapp
} from "../common/Icons";
import { createGeneralOrderLink } from "../../utils/whatsapp";

export default function HeroSection({ featuredProduct }) {
  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-emerald text-ivory">
      <img
        src={featuredProduct.image}
        alt={featuredProduct.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,17,14,0.92)_0%,rgba(1,17,14,0.68)_36%,rgba(1,17,14,0.22)_72%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,rgba(245,241,231,1),rgba(245,241,231,0))]" />

      <Container className="relative z-10 flex min-h-[82vh] items-center pb-24 pt-16">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase text-gold">MORFAL Formal Shoes</p>
          <h1 className="mt-5 font-display text-6xl leading-none text-ivory sm:text-7xl lg:text-8xl">
            MORFAL
          </h1>
          <p className="mt-5 max-w-xl text-xl font-semibold leading-8 text-ivory sm:text-2xl">
            Prestige formal footwear with the restraint, polish, and status signal of a
            luxury timepiece.
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-ivory/78">
            Built for interviews, ceremonies, office presence, and the moments where your
            shoes need to say discipline before you speak.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                to="/products"
                variant="secondary"
                leadingIcon={<IconArrowRight className="h-4 w-4" />}
              >
                View Collection
              </Button>
              <Button
                href={createGeneralOrderLink()}
                variant="whatsapp"
                leadingIcon={<IconWhatsapp className="h-4 w-4" />}
              >
                WhatsApp Order
              </Button>
          </div>

          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              { icon: IconSparkle, title: "Calf-finish shine" },
              { icon: IconShield, title: "Formal authority" },
              { icon: IconCheck, title: "Direct ordering" }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex min-h-16 items-center gap-3 border border-white/15 bg-white/8 px-4 py-3 backdrop-blur-md"
                >
                  <div className="bg-gold/15 p-2 text-gold">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-ivory">{item.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
