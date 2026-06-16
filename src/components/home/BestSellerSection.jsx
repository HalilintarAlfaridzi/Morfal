import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import ProductGrid from "../product/ProductGrid";

export default function BestSellerSection({ products }) {
  return (
    <section className="section-shell bg-emerald text-ivory">
      <Container>
          <SectionTitle
            label="Best Sellers"
            title="Most selected formal pairs"
            description="A darker presentation helps the best sellers stand out with a premium contrast."
            className="max-w-3xl [&_h2]:text-ivory [&_p:not(.label-chip)]:text-ivory/70"
          />
          <div className="mt-8">
            <ProductGrid
              products={products}
              tone="dark"
              className="xl:grid-cols-3"
            />
          </div>
      </Container>
    </section>
  );
}
