import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "softGhost";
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
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-all duration-200 ease-out";

  const variants = {
    primary: "bg-action-green-dark px-6 text-paper hover:bg-forest",
    secondary:
      "border border-line bg-white/60 px-6 text-ink hover:bg-white",
    outline:
      "border border-line bg-transparent px-6 text-ink hover:bg-white/40",
    softGhost:
      "group whitespace-nowrap border border-line bg-white/[0.55] pl-6 pr-2 text-ink backdrop-blur-[2px] hover:-translate-y-px hover:border-ink/20 hover:bg-white/[0.80] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
  };

  const content = (
    <>
      {children}
      {arrow &&
        (variant === "softGhost" ? (
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.88] text-forest shadow-btn ring-1 ring-ink/5 transition-colors duration-200 group-hover:bg-white"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        ) : (
          <span aria-hidden>→</span>
        ))}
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
