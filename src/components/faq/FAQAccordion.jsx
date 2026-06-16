import { useState } from "react";
import { cn } from "../../utils/cn";
import { IconChevronDown } from "../common/Icons";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = index === openIndex;

        return (
          <article
            key={item.id}
            className={cn(
              "overflow-hidden rounded-lg border bg-white/90 transition",
              isOpen ? "border-gold/30 shadow-[0_18px_50px_rgba(17,17,17,0.08)]" : "border-beige"
            )}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="text-base font-semibold leading-7 text-ink sm:text-lg">
                {item.question}
              </span>
              <IconChevronDown
                className={cn(
                  "h-5 w-5 text-gold transition duration-300",
                  isOpen && "rotate-180"
                )}
              />
            </button>

            <div
              className="overflow-hidden px-5 transition-all duration-300 ease-out sm:px-6"
              style={{
                maxHeight: isOpen ? "220px" : "0px",
                opacity: isOpen ? 1 : 0
              }}
            >
              <p className="pb-5 text-sm leading-7 text-muted sm:text-base">{item.answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
