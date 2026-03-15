import { cn } from "../../utils";

export const Button = ({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold tracking-widest uppercase text-xs px-8 py-4 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent";
  const styles = {
    primary:
      "bg-gold text-navy hover:bg-gold-light focus:ring-gold disabled:opacity-40 disabled:cursor-not-allowed",
    outline:
      "border border-gold text-gold hover:bg-gold hover:text-navy focus:ring-gold disabled:opacity-40 disabled:cursor-not-allowed",
    ghost:
      "text-gold hover:text-gold-light underline-offset-4 hover:underline focus:ring-gold",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles[variant], className)}
      style={
        variant === "primary"
          ? { background: "#C9A84C", color: "#0B0F1A" }
          : variant === "outline"
            ? { border: "1px solid #C9A84C", color: "#C9A84C" }
            : { color: "#C9A84C" }
      }
    >
      {children}
    </button>
  );
};
