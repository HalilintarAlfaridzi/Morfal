import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import {
  IconClock,
  IconFeather,
  IconMessage,
  IconShield,
  IconSparkle
} from "../common/Icons";
import { brandValues } from "../../data/brandValues";
import { cn } from "../../utils/cn";

const iconMap = {
  Sparkle: IconSparkle,
  Feather: IconFeather,
  Message: IconMessage,
  Shield: IconShield,
  Clock: IconClock
};

export default function WhyChooseSection() {
  return (
    <section className="section-shell">
      <Container>
        <SectionTitle
          label="Why Choose MORFAL"
          title="Built to feel premium, calm, and trustworthy"
          description="These are the details that make the brand feel like a real formal shoe store rather than a generic ecommerce template."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {brandValues.map((value) => {
            const Icon = iconMap[value.icon];

            return (
              <article key={value.id} className="card-premium p-6">
                <div className="inline-flex rounded-2xl bg-gold/10 p-3 text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl leading-tight text-ink">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{value.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
