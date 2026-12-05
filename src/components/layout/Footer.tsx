import Link from "next/link";

const footerLinks = [
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Software", href: "/software" },
  { label: "Projects", href: "/projects" },
  { label: "Partner Network", href: "/partner-network" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mx-auto mt-7 w-full max-w-[1100px] px-5 pb-8 sm:px-6 lg:mt-8 lg:px-0 lg:pb-10">
      <div className="flex flex-col gap-5 border-t border-ink/10 pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Link
            href="/"
            className="text-[18px] font-semibold tracking-[-0.04em] text-ink"
          >
            AKPC<span className="text-action-green-dark">.</span>
          </Link>
          <span className="meta-label text-ink-muted">Precision Components</span>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-ink-muted lg:gap-x-5 lg:text-[13px]"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
          &copy; {new Date().getFullYear()} AK Precision Components
        </p>
      </div>
    </footer>
  );
}
