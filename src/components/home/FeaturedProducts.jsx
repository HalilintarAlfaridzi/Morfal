import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import ProductGrid from "../product/ProductGrid";

export default function FeaturedProducts({ products }) {
  return (
    <section className="section-shell">
      <Container>
        <SectionTitle
          label="Featured Collection"
          title="Formal shoes designed for professional looks"
          description="A curated selection of featured pairs that balance elegance, comfort, and everyday wearability."
        />
        <div className="mt-8">
          <ProductGrid products={products} className="xl:grid-cols-3 2xl:grid-cols-4" />
        </div>
      </Container>
    </section>
  );
}
