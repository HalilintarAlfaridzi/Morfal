import { useState } from "react";
import { cn } from "../../utils/cn";

export default function ProductGallery({ images, alt }) {
  const safeImages = images?.length ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  if (!safeImages.length) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-beige bg-white shadow-[0_20px_60px_rgba(6,37,31,0.1)]">
        <img
          src={activeImage}
          alt={alt}
          className="h-[420px] w-full object-cover sm:h-[520px]"
        />
      </div>

      {safeImages.length > 1 ? (
        <div className="grid grid-cols-3 gap-3">
          {safeImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "overflow-hidden rounded border transition",
                index === activeIndex
                  ? "border-gold ring-2 ring-gold/20"
                  : "border-beige hover:border-gold/50"
              )}
              aria-label={`View product image ${index + 1}`}
            >
              <img src={image} alt="" aria-hidden="true" className="h-28 w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
