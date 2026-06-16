import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Container from "../common/Container";
import Button from "../common/Button";
import {
  IconArrowRight,
  IconClose,
  IconMenu,
  IconWhatsapp
} from "../common/Icons";
import { navLinks } from "../../data/navLinks";
import { site } from "../../data/site";
import { createGeneralOrderLink } from "../../utils/whatsapp";
import { cn } from "../../utils/cn";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    cn(
      "relative inline-flex items-center py-2 text-sm font-bold transition",
      isActive ? "text-gold" : "text-ivory/80 hover:text-gold"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-emerald/95 text-ivory backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="group inline-flex items-baseline gap-2">
            <span className="font-display text-4xl leading-none text-ivory transition group-hover:text-gold">
              {site.name}
            </span>
            <span className="hidden text-[0.65rem] uppercase text-gold sm:inline">
              Formal Shoes
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              href={createGeneralOrderLink()}
              variant="whatsapp"
              leadingIcon={<IconWhatsapp className="h-4 w-4" />}
              trailingIcon={<IconArrowRight className="h-4 w-4" />}
            >
              WhatsApp Order
            </Button>
          </div>

          <button
            type="button"
            className="btn-base border border-white/15 bg-white/5 text-ivory lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        <div
          className={cn(
            "grid overflow-hidden border-t border-white/10 transition-all duration-300 ease-out lg:hidden",
            isOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0">
            <nav className="flex flex-col gap-2 py-4" aria-label="Mobile primary">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      "rounded px-4 py-3 text-sm font-medium transition",
                      isActive
                        ? "bg-gold/10 text-gold"
                        : "text-ivory/80 hover:bg-white/5 hover:text-gold"
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="grid gap-3 pt-1">
              <Button
                href={createGeneralOrderLink()}
                variant="whatsapp"
                className="w-full justify-center"
                leadingIcon={<IconWhatsapp className="h-4 w-4" />}
              >
                WhatsApp Order
              </Button>
              <p className="px-1 text-xs leading-6 text-ivory/60">
                Ask about product availability, size, color, and ordering details through
                WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
