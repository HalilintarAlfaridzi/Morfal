import Button from "../common/Button";
import { IconFilter, IconSearch } from "../common/Icons";

export default function ProductFilters({
  searchTerm,
  setSearchTerm,
  selectedPrice,
  setSelectedPrice,
  priceOptions,
  selectedColor,
  setSelectedColor,
  colorOptions,
  resetFilters
}) {
  return (
    <section className="card-premium p-5 sm:p-6 lg:p-8">
      <div className="grid gap-4 lg:grid-cols-12">
        <label className="relative block lg:col-span-5">
          <span className="sr-only">Search products</span>
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search product, category, color, or material"
            className="input-premium pl-11"
          />
        </label>

        <div className="lg:col-span-3">
          <label className="mb-2 block text-xs font-semibold uppercase text-muted">
            Price
          </label>
          <select
            value={selectedPrice}
            onChange={(event) => setSelectedPrice(event.target.value)}
            className="select-premium"
          >
            {priceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label className="mb-2 block text-xs font-semibold uppercase text-muted">
            Color
          </label>
          <select
            value={selectedColor}
            onChange={(event) => setSelectedColor(event.target.value)}
            className="select-premium"
          >
            {colorOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-1 lg:self-end">
          <Button
            variant="outline"
            onClick={resetFilters}
            className="w-full justify-center"
            leadingIcon={<IconFilter className="h-4 w-4" />}
          >
            Reset
          </Button>
        </div>
      </div>
    </section>
  );
}
