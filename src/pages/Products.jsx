import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import ProductFilters from "../components/product/ProductFilters";
import ProductGrid from "../components/product/ProductGrid";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";

const matchPrice = (product, selectedPrice) => {
  if (selectedPrice === "Under Rp300.000") return product.price < 300000;
  if (selectedPrice === "Rp300.000 - Rp500.000")
    return product.price >= 300000 && product.price <= 500000;
  if (selectedPrice === "Rp500.000 - Rp800.000")
    return product.price > 500000 && product.price <= 800000;
  if (selectedPrice === "Above Rp800.000") return product.price > 800000;
  return true;
};

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [selectedPrice, setSelectedPrice] = useState("All Prices");
  const [selectedColor, setSelectedColor] = useState("All Colors");

  usePageMeta({
    title: "Formal Shoes Collection | MORFAL",
    description:
      "Browse MORFAL formal shoes by brand, price, and color. Order directly through WhatsApp with a luxury catalog experience."
  });

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedBrand("All Brands");
    setSelectedPrice("All Prices");
    setSelectedColor("All Colors");
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const searchable = [
      product.name,
      product.brand,
      product.category,
      product.color,
      product.material
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !normalizedSearch || searchable.includes(normalizedSearch);
    const matchesBrand = selectedBrand === "All Brands" || product.brand === selectedBrand;
    const matchesColor = selectedColor === "All Colors" || product.color === selectedColor;
    const matchesSelectedPrice = matchPrice(product, selectedPrice);

    return matchesSearch && matchesBrand && matchesColor && matchesSelectedPrice;
  });

  return (
    <>
      <PageHeader
        label="MORFAL Collection"
        title="Browse formal shoes for work, school, and important occasions"
        description="Use search and filters to find a suitable pair by brand, price, or color."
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
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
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
              Search checks the product name, brand, category, color, and material. Price, brand,
              and color filters are powered by static local data only.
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
