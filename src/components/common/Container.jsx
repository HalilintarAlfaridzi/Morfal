import { cn } from "../../utils/cn";

export default function Container({ className, children, ...props }) {
  return (
    <div className={cn("container-shell", className)} {...props}>
      {children}
    </div>
  );
}
