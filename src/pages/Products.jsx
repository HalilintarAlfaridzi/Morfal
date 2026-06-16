import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import ProductFilters from "../components/product/ProductFilters";
import ProductGrid from "../components/product/ProductGrid";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";

const priceFilters = [
  { label: "All Prices", matches: () => true },
  { label: "Under Rp1.300.000", matches: (price) => price < 1300000 },
  {
    label: "Rp1.300.000 - Rp1.600.000",
    matches: (price) => price >= 1300000 && price <= 1600000
  },
  {
    label: "Rp1.600.000 - Rp1.800.000",
    matches: (price) => price > 1600000 && price <= 1800000
  },
  { label: "Above Rp1.800.000", matches: (price) => price > 1800000 }
];

const priceOptions = priceFilters.map((filter) => filter.label);
const colorOptions = [
  "All Colors",
  ...Array.from(new Set(products.map((product) => product.color))).sort()
];

const matchPrice = (product, selectedPrice) => {
  const filter = priceFilters.find((priceFilter) => priceFilter.label === selectedPrice);
  return filter ? filter.matches(product.price) : true;
};

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("All Prices");
  const [selectedColor, setSelectedColor] = useState("All Colors");

  usePageMeta({
    title: "Formal Shoes Collection | MORFAL",
    description:
      "Browse MORFAL formal shoes by price and color. Order directly through WhatsApp with a luxury catalog experience."
  });

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedPrice("All Prices");
    setSelectedColor("All Colors");
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const searchable = [
      product.name,
      product.category,
      product.color,
      product.material
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !normalizedSearch || searchable.includes(normalizedSearch);
    const matchesColor = selectedColor === "All Colors" || product.color === selectedColor;
    const matchesSelectedPrice = matchPrice(product, selectedPrice);

    return matchesSearch && matchesColor && matchesSelectedPrice;
  });

  return (
    <>
      <PageHeader
        label="MORFAL Collection"
        title="Browse formal shoes for work, school, and important occasions"
        description="Use search and filters to find a suitable pair by price or color."
      >
        <div className="flex flex-wrap gap-3">
          <span className="pill">Frontend-only catalog</span>
          <span className="pill">WhatsApp ordering</span>
          <span className="pill">{products.length} products</span>
        </div>
      </PageHeader>

      <section className="section-shell pt-8">
        <Container>
          <ProductFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
            priceOptions={priceOptions}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            colorOptions={colorOptions}
            resetFilters={resetFilters}
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-muted">Results</p>
              <p className="mt-1 text-2xl font-semibold text-ink">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted">
              Search checks the product name, category, color, and material. Price and color
              filters are powered by static local data only.
            </p>
          </div>

          <div className="mt-8">
            <ProductGrid products={filteredProducts} onReset={resetFilters} />
          </div>
        </Container>
      </section>
    </>
  );
}
