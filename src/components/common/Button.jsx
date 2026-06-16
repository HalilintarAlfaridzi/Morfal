import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

const variantClasses = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  outline: "btn-outline",
  inverse: "btn-inverse",
  whatsapp: "btn-whatsapp"
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-4 text-base"
};

export default function Button({
  href,
  to,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  leadingIcon,
  trailingIcon,
  ...props
}) {
  const classes = cn("btn-base", variantClasses[variant], sizeClasses[size], className);

  const content = (
    <>
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href);

    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
