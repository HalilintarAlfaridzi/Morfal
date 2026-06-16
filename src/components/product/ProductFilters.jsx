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
    <section className="rounded-lg border border-beige bg-white/95 p-4 shadow-[0_14px_38px_rgba(6,37,31,0.07)] sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(260px,1.4fr)_minmax(190px,0.75fr)_minmax(190px,0.75fr)_auto] lg:items-end">
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-xs font-semibold uppercase text-muted"
          >
            Search
          </label>
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="product-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Product, category, color, or material"
              className="input-premium h-12 pl-11"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="product-price"
            className="mb-2 block text-xs font-semibold uppercase text-muted"
          >
            Price
          </label>
          <select
            id="product-price"
            value={selectedPrice}
            onChange={(event) => setSelectedPrice(event.target.value)}
            className="select-premium h-12"
          >
            {priceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="product-color"
            className="mb-2 block text-xs font-semibold uppercase text-muted"
          >
            Color
          </label>
          <select
            id="product-color"
            value={selectedColor}
            onChange={(event) => setSelectedColor(event.target.value)}
            className="select-premium h-12"
          >
            {colorOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Button
            variant="outline"
            onClick={resetFilters}
            className="h-12 w-full justify-center px-4 lg:w-auto lg:min-w-28"
            leadingIcon={<IconFilter className="h-4 w-4" />}
          >
            Reset
          </Button>
        </div>
      </div>
    </section>
  );
}
