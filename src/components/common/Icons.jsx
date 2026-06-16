import { cn } from "../../utils/cn";

function IconBase({ children, className, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </IconBase>
  );
}

export function IconCheck(props) {
  return (
    <IconBase {...props}>
      <path d="m5 13 4 4L19 7" />
    </IconBase>
  );
}

export function IconChevronDown(props) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}

export function IconClose(props) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </IconBase>
  );
}

export function IconClock(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </IconBase>
  );
}

export function IconFeather(props) {
  return (
    <IconBase {...props}>
      <path d="M20 4c-4 0-8 2-11 5-4 4-5 8-5 11 3 0 7-1 11-5 3-3 5-7 5-11Z" />
      <path d="M5 19c3-1 6-3 9-6" />
    </IconBase>
  );
}

export function IconFilter(props) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16l-6 7v5l-4 2v-7L4 6Z" />
    </IconBase>
  );
}

export function IconInstagram(props) {
  return (
    <IconBase {...props}>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function IconLocation(props) {
  return (
    <IconBase {...props}>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </IconBase>
  );
}

export function IconMenu(props) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </IconBase>
  );
}

export function IconMessage(props) {
  return (
    <IconBase {...props}>
      <path d="M20 15a3 3 0 0 1-3 3H9l-5 3 1.5-4.5A3 3 0 0 1 3 13V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v8Z" />
    </IconBase>
  );
}

export function IconPhone(props) {
  return (
    <IconBase {...props}>
      <path d="M8 3h8l1 4-3 2c1 3 3 5 6 6l2-3 4 1v8c0 1-1 2-2 2C11 23 1 13 1 4c0-1 1-2 2-2l5 1Z" />
    </IconBase>
  );
}

export function IconSearch(props) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </IconBase>
  );
}

export function IconShield(props) {
  return (
    <IconBase {...props}>
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8L15.5 10" />
    </IconBase>
  );
}

export function IconSparkle(props) {
  return (
    <IconBase {...props}>
      <path d="m12 3 1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3Z" />
    </IconBase>
  );
}

export function IconStar(props) {
  return (
    <IconBase {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.3 1.1 6.1L12 17.1 6.4 20l1.1-6.1L3 9.6l6.2-.9L12 3Z" />
    </IconBase>
  );
}

export function IconWhatsapp(props) {
  return (
    <IconBase {...props}>
      <path d="M20 11.8A8 8 0 0 1 8.3 19L4 20l1-4.2A8 8 0 1 1 20 11.8Z" />
      <path d="M9.5 8.8c.3-.6.7-.6 1.1-.5h.7c.2 0 .4 0 .5.4l.9 2c.1.2.1.5 0 .7l-.6.7c-.2.2-.2.4 0 .7.4.7 1.2 1.7 2.1 2.1.3.1.5.1.7-.1l.8-.7c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.3.4.6v.7c0 .6-.5 1.1-1.1 1.2-.7.1-1.6 0-2.8-.5-2.3-1-4.6-3.3-5.7-5.7-.5-1.2-.6-2.1-.5-2.8.1-.6.5-1.1 1-1.2Z" />
    </IconBase>
  );
}

export function IconClockOutline(props) {
  return <IconClock {...props} />;
}

