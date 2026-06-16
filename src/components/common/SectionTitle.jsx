import { cn } from "../../utils/cn";

export default function SectionTitle({
  label,
  title,
  description,
  align = "left",
  className
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {label ? <p className="label-chip mb-4">{label}</p> : null}
      <h2 className="text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-7 text-muted sm:text-lg",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
