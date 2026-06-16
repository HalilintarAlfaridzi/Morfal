import { Link } from "react-router-dom";
import Container from "../common/Container";
import Button from "../common/Button";
import {
  IconArrowRight,
  IconInstagram,
  IconLocation,
  IconPhone,
  IconWhatsapp
} from "../common/Icons";
import { categories } from "../../data/categories";
import { navLinks } from "../../data/navLinks";
import { site } from "../../data/site";
import { createGeneralOrderLink } from "../../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-emerald text-ivory">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
          <div className="max-w-md">
            <p className="label-chip border-white/15 bg-white/5 text-gold">{site.name}</p>
            <p className="mt-5 font-display text-3xl leading-tight text-ivory">
              Formal shoes with the quiet status of a luxury timepiece.
            </p>
            <p className="mt-4 text-sm leading-7 text-ivory/70">
              {site.description} The catalog is frontend-only and uses WhatsApp for direct
              ordering.
            </p>
            <div className="mt-6">
              <Button
                href={createGeneralOrderLink()}
                variant="whatsapp"
                leadingIcon={<IconWhatsapp className="h-4 w-4" />}
                trailingIcon={<IconArrowRight className="h-4 w-4" />}
              >
                WhatsApp Order
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="transition hover:text-gold">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gold">
              Categories
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              {categories.map((category) => (
                <li key={category.slug}>{category.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/70">
              <li className="flex items-start gap-3">
                <IconPhone className="mt-0.5 h-4 w-4 text-gold" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <IconInstagram className="mt-0.5 h-4 w-4 text-gold" />
                <span>{site.instagramHandle}</span>
              </li>
              <li className="flex items-start gap-3">
                <IconLocation className="mt-0.5 h-4 w-4 text-gold" />
                <span>{site.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Frontend-only catalog website.
          </p>
          <p>Built for a polished formal footwear shopping experience.</p>
        </div>
      </Container>
    </footer>
  );
}
