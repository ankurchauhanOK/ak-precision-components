import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  arrow = false,
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors duration-200";

  const variants = {
    primary:
      "bg-action-green-dark text-paper hover:bg-forest",
    secondary:
      "border border-line bg-white/60 text-ink hover:bg-white",
    outline:
      "border border-line bg-transparent text-ink hover:bg-white/40",
  };

  const content = (
    <>
      {children}
      {arrow && <span aria-hidden>→</span>}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
