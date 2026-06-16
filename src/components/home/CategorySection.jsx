import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { IconArrowRight } from "../common/Icons";

export default function CategorySection({ categories }) {
  return (
    <section className="section-shell pt-0">
      <Container>
        <SectionTitle
          label="Product Categories"
          title="Choose the right formal silhouette"
          description="Each category supports a different balance of structure, comfort, and visual presence."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <article key={category.slug} className="card-premium overflow-hidden">
              <img src={category.image} alt={category.name} className="h-64 w-full object-cover" />
              <div className="space-y-4 p-5 sm:p-6">
                <p className="label-chip">{category.name}</p>
                <p className="text-sm leading-7 text-muted">{category.description}</p>
                <Button
                  to="/products"
                  variant="outline"
                  size="sm"
                  trailingIcon={<IconArrowRight className="h-4 w-4" />}
                >
                  View Products
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
