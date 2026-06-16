import ProductCard from "./ProductCard";
import Button from "../common/Button";
import { IconArrowRight } from "../common/Icons";
import { cn } from "../../utils/cn";

export default function ProductGrid({
  products,
  tone = "light",
  className,
  emptyTitle = "No products found.",
  emptyDescription = "Try changing the keyword, brand, price range, or color filter.",
  onReset
}) {
  if (!products.length) {
    return (
      <div className="card-premium mx-auto max-w-2xl p-8 text-center">
        <h3 className="text-2xl text-ink">{emptyTitle}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{emptyDescription}</p>
        {onReset ? (
          <div className="mt-6">
            <Button variant="outline" onClick={onReset} trailingIcon={<IconArrowRight className="h-4 w-4" />}>
              Reset Filters
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} tone={tone} />
      ))}
    </div>
  );
}
