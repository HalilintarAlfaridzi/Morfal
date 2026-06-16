import { Link, useParams } from "react-router-dom";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import PageHeader from "../components/common/PageHeader";
import ProductGallery from "../components/product/ProductGallery";
import RelatedProducts from "../components/product/RelatedProducts";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPrice } from "../utils/formatPrice";
import { createProductOrderLink } from "../utils/whatsapp";
import { IconArrowRight, IconCheck, IconWhatsapp } from "../components/common/Icons";
import { cn } from "../utils/cn";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  usePageMeta({
    title: product ? `${product.name} | MORFAL Formal Shoes` : "Product Detail | MORFAL",
    description: product
      ? `${product.name} by ${product.brand}. ${product.description}`
      : "Browse luxury formal shoes from MORFAL."
  });

  if (!product) {
    return (
      <section className="section-shell">
        <Container>
          <div className="card-premium p-8 text-center">
            <p className="label-chip mx-auto">Product not found</p>
            <h1 className="mt-5 text-3xl text-ink">This product page is unavailable</h1>
            <p className="mt-3 text-sm leading-7 text-muted">
              The product slug may be incorrect or the item may no longer be listed.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/products" trailingIcon={<IconArrowRight className="h-4 w-4" />}>
                Back to Products
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const relatedProducts = products
    .filter((item) => item.slug !== product.slug)
    .filter(
      (item) =>
        item.category === product.category ||
        item.brand === product.brand ||
        item.color === product.color
    )
    .slice(0, 4);

  return (
    <>
      <PageHeader
        label="Product Detail"
        title={product.name}
        description="Review the product details and contact MORFAL through WhatsApp for availability."
      >
        <div className="flex flex-wrap gap-3">
          <span className="pill">{product.brand}</span>
          <span className="pill">{product.category}</span>
          <span className="pill">{product.color}</span>
        </div>
      </PageHeader>

      <section className="section-shell pt-8">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.02fr,0.98fr]">
            <ProductGallery images={product.gallery} alt={product.name} />

            <div className="card-premium p-6 sm:p-8">
              <p className="label-chip">{product.brand}</p>
              <h1 className="mt-5 text-3xl leading-tight text-ink sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-3 text-3xl font-semibold text-brown">
                {formatPrice(product.price)}
              </p>
              <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                {product.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Brand", value: product.brand },
                  { label: "Category", value: product.category },
                  { label: "Color", value: product.color },
                  { label: "Material", value: product.material }
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-beige bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.label}</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                  Available Sizes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span key={size} className="pill font-medium">
                      {size}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Ask size availability through WhatsApp.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={createProductOrderLink(product.name)}
                  variant="whatsapp"
                  leadingIcon={<IconWhatsapp className="h-4 w-4" />}
                  trailingIcon={<IconArrowRight className="h-4 w-4" />}
                  className="flex-1 justify-center"
                >
                  WhatsApp Order
                </Button>
                <Button to="/products" variant="outline" className="flex-1 justify-center">
                  Browse More
                </Button>
              </div>

              <div className="mt-6 rounded-2xl border border-gold/20 bg-gold/10 p-4">
                <div className="flex items-start gap-3">
                  <span className="rounded-full bg-gold/15 p-1.5 text-gold">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-7 text-brown">
                    No cart, checkout, or payment system is included. Ordering happens directly
                    through WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="card-premium p-6">
              <p className="label-chip">Description</p>
              <p className="mt-4 text-sm leading-7 text-muted">{product.description}</p>
            </article>
            <article className="card-premium p-6">
              <p className="label-chip">Suitable For</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                {product.suitableFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-premium p-6">
              <p className="label-chip">Care Instructions</p>
              <p className="mt-4 text-sm leading-7 text-muted">{product.careInstructions}</p>
            </article>
          </div>
        </Container>
      </section>

      <RelatedProducts products={relatedProducts} />
    </>
  );
}
