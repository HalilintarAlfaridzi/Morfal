import Container from "./Container";
import SectionTitle from "./SectionTitle";

export default function PageHeader({ label, title, description, children }) {
  return (
    <section className="border-b border-beige bg-[linear-gradient(180deg,rgba(6,37,31,0.08),rgba(245,241,231,0.96))] py-12 sm:py-16">
      <Container>
        <SectionTitle label={label} title={title} description={description} />
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
