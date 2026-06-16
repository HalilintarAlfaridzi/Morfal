import SectionTitle from "../common/SectionTitle";
import ProductGrid from "./ProductGrid";

export default function RelatedProducts({ products }) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="section-shell">
      <div className="container-shell">
        <SectionTitle
          label="Related Products"
          title="More formal pairs to consider"
          description="These products share the same category, color, or brand direction."
        />
        <div className="mt-8">
          <ProductGrid products={products} className="xl:grid-cols-4" />
        </div>
      </div>
    </section>
  );
}
