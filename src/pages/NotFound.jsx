import Container from "../components/common/Container";
import Button from "../components/common/Button";
import PageHeader from "../components/common/PageHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import { IconArrowRight } from "../components/common/Icons";

export default function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found | MORFAL",
    description: "The requested MORFAL page could not be found."
  });

  return (
    <section className="section-shell">
      <Container>
        <div className="card-premium p-8 text-center">
          <p className="label-chip mx-auto">404</p>
          <h1 className="mt-5 text-4xl text-ink">Page not found</h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            The page you requested does not exist. Return to the catalog or go back home.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/" trailingIcon={<IconArrowRight className="h-4 w-4" />}>
              Home
            </Button>
            <Button to="/products" variant="outline" trailingIcon={<IconArrowRight className="h-4 w-4" />}>
              Products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
