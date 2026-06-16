import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import { brandValues } from "../data/brandValues";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { IconArrowRight, IconCheck } from "../components/common/Icons";

export default function AboutPage() {
  const featuredProduct = products.find((product) => product.isBestSeller) ?? products[0];

  usePageMeta({
    title: "About MORFAL | Luxury Formal Shoes Brand",
    description:
      "Learn the MORFAL brand story, mission, values, and quality promise for luxury formal shoes."
  });

  return (
    <>
      <PageHeader
        label="About MORFAL"
        title="A formal shoe brand built for confidence and clean presentation"
        description="MORFAL focuses on prestige formal shoes for students, professionals, and anyone who needs a refined look in formal moments."
      />

      <section className="section-shell pt-8">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr] lg:items-stretch">
            <div className="card-premium p-6 sm:p-8 lg:p-10">
              <SectionTitle
                label="Brand Story"
                title="Created for people who need formal shoes without extra complexity"
                description="From school ceremonies to office meetings, MORFAL is designed to make formal styling feel simple, direct, and polished."
              />

              <div className="mt-8 space-y-4 text-sm leading-7 text-muted">
                <p>
                  MORFAL was created for people who need formal shoes that look elegant,
                  mature, and professional without feeling complicated.
                </p>
                <p>
                  The brand sits between premium and accessible, offering a clean catalog that
                  prioritizes good presentation, clear product details, and direct WhatsApp
                  ordering.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Professional appearance",
                  "Comfort for long days",
                  "Timeless formal styling",
                  "Simple WhatsApp ordering"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-sand px-4 py-3">
                    <IconCheck className="h-4 w-4 text-gold" />
                    <span className="text-sm font-medium text-charcoal">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-dark overflow-hidden p-5 sm:p-6 lg:p-8">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="card-premium p-6 sm:p-8">
              <p className="label-chip">Mission</p>
              <p className="mt-4 text-lg leading-8 text-ink">
                To provide elegant and professional formal shoes that help students, workers,
                and young professionals look confident in important moments.
              </p>
            </article>
            <article className="card-premium p-6 sm:p-8">
              <p className="label-chip">Vision</p>
              <p className="mt-4 text-lg leading-8 text-ink">
                To become a trusted formal shoes brand known for clean design, comfort, and
                professional style.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
            <article className="card-premium p-6 sm:p-8">
              <SectionTitle
                label="Why MORFAL Exists"
                title="Formal shoes should be easy to understand and easy to order"
                description="Many students and workers need a pair that works across interviews, presentations, office routines, and ceremonies."
              />
            </article>
            <article className="card-premium p-6 sm:p-8">
              <p className="label-chip">Quality Promise</p>
              <ul className="mt-4 space-y-4 text-sm leading-7 text-muted">
                {[
                  "Formal appearance that feels mature and clean.",
                  "Comfortable fit for long school, campus, or office days.",
                  "Premium-looking finishes that support the brand image.",
                  "Direct communication through WhatsApp without checkout friction."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <SectionTitle
            label="Brand Values"
            title="The values behind the catalog"
            description="These values shape the way MORFAL looks, writes, and guides users through the site."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {brandValues.map((value) => (
              <article key={value.id} className="card-premium p-6">
                <p className="label-chip">Value</p>
                <h3 className="mt-4 text-2xl text-ink">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="card-dark overflow-hidden p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="label-chip border-white/15 bg-white/5 text-gold">Professional Image</p>
                <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl">
                  Premium formal shoes for the next important moment.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-ivory/70 sm:text-base">
                  MORFAL is designed to support the first impression you make at interviews,
                  presentations, ceremonies, and everyday professional settings.
                </p>
              </div>
              <div>
                <Button
                  to="/products"
                  variant="inverse"
                  trailingIcon={<IconArrowRight className="h-4 w-4" />}
                >
                  View Collection
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
