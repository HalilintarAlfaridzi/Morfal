import { Link } from "react-router-dom";
import Button from "../common/Button";
import { IconArrowRight, IconWhatsapp } from "../common/Icons";
import { cn } from "../../utils/cn";
import { createProductOrderLink } from "../../utils/whatsapp";
import { formatPrice } from "../../utils/formatPrice";

export default function ProductCard({ product, tone = "light", className }) {
  const isDark = tone === "dark";

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-lg border transition duration-300 hover:-translate-y-1",
        isDark
          ? "card-dark border-white/10 bg-white/5"
          : "card-premium border-beige bg-white",
        className
      )}
    >
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-emerald">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={cn(
              "h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]",
              isDark && "brightness-[0.96]"
            )}
          />
          <div className="absolute left-4 top-4">
            <span className="label-chip bg-emerald/85 text-gold backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        </div>
      </Link>

      <div className={cn("space-y-4 p-5 sm:p-6", isDark && "text-ivory")}>
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className={cn("text-xs font-bold uppercase", isDark ? "text-gold/80" : "text-gold")}>
                {product.brand}
              </p>
              <h3 className={cn("mt-2 text-xl leading-snug", isDark ? "text-ivory" : "text-ink")}>
                {product.name}
              </h3>
            </div>
            <p className={cn("shrink-0 rounded px-3 py-1 text-xs font-semibold", isDark ? "bg-white/10 text-ivory" : "bg-emerald/8 text-emerald")}>
              {product.color}
            </p>
          </div>

          <p className={cn("text-lg font-semibold", isDark ? "text-ivory" : "text-ink")}>
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            to={`/products/${product.slug}`}
            variant={isDark ? "outline" : "outline"}
            size="sm"
            className="flex-1 justify-center"
            trailingIcon={<IconArrowRight className="h-4 w-4" />}
          >
            View Detail
          </Button>
          <Button
            href={createProductOrderLink(product.name)}
            variant="whatsapp"
            size="sm"
            className="flex-1 justify-center"
            leadingIcon={<IconWhatsapp className="h-4 w-4" />}
          >
            Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}
