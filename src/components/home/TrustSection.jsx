import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import { IconCheck, IconMessage, IconShield, IconSparkle } from "../common/Icons";

const trustPoints = [
  {
    title: "Premium look",
    description: "Clean visuals, formal colors, and strong typography create a polished first impression.",
    icon: IconSparkle
  },
  {
    title: "Comfort focused",
    description: "The catalog highlights shoes that are suitable for long days at school or work.",
    icon: IconShield
  },
  {
    title: "Direct support",
    description: "Visitors can ask about size, color, and availability through WhatsApp.",
    icon: IconMessage
  },
  {
    title: "Formal ready",
    description: "Designed for interviews, meetings, graduations, and other important moments.",
    icon: IconCheck
  }
];

export default function TrustSection() {
  return (
    <section className="section-shell pt-0">
      <Container>
        <SectionTitle
          label="Customer Trust"
          title="Clear details make the catalog feel reliable"
          description="Everything on the site reinforces the idea that MORFAL is a real formal shoe brand with a professional ordering flow."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {trustPoints.map((point) => {
            const Icon = point.icon;

            return (
              <article key={point.title} className="card-premium p-6">
                <div className="inline-flex rounded-2xl bg-gold/10 p-3 text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl text-ink">{point.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{point.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
