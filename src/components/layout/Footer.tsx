import Link from "next/link";

const footerLinks = {
  Manufacturing: [
    { label: "CNC Turning", href: "/manufacturing/cnc-turning" },
    { label: "VMC Machining", href: "/manufacturing/vmc" },
    { label: "Materials", href: "/manufacturing/materials" },
    { label: "Quality", href: "/manufacturing/quality" },
    { label: "Gallery", href: "/manufacturing/gallery" },
  ],
  Software: [
    { label: "Smart Factory Lite", href: "/smart-factory" },
    { label: "Factory ERP", href: "/software/factory-erp" },
    { label: "Production Management", href: "/software/production-management" },
    { label: "Inventory", href: "/software/inventory" },
    { label: "Quality Control", href: "/software/quality-control" },
    { label: "Machine Monitoring", href: "/software/machine-monitoring" },
  ],
  "Industrial Partner Network": [
    { label: "Industrial Service", href: "/partner-network" },
    { label: "Automation & Integration", href: "/partner-network" },
    { label: "Gauging & Inspection", href: "/partner-network" },
    { label: "Installation & Commissioning", href: "/partner-network" },
    { label: "Become a Partner", href: "/contact" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper text-ink">
      <div className="jv-container py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
          <div>
            <Link
              href="/"
              className="inline-flex items-baseline text-[24px] font-semibold tracking-[-0.04em] text-ink"
            >
              AKPC<span className="text-action-green-dark">.</span>
            </Link>
            <p className="meta-label mt-2 text-ink-muted">Precision Components</p>
            <p className="mt-5 max-w-[300px] text-[15px] leading-[1.65] text-ink-muted">
              Precision component manufacturing, factory software and an
              expanding industrial partner network.
            </p>
            <p className="meta-label mt-8 text-ink-muted">
              Rudrapur · Uttarakhand · India
            </p>
          </div>

          <nav
            className="grid grid-cols-1 gap-x-6 gap-y-10 text-left sm:grid-cols-2 md:gap-x-10"
            aria-label="Footer"
          >
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h2 className="meta-label text-ink-muted">{title}</h2>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={`${title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[14px] font-normal leading-[1.5] text-ink-muted transition-colors duration-200 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p className="font-mono uppercase tracking-[0.12em]">
            &copy; {new Date().getFullYear()} AK Precision Components
          </p>
          <p className="font-mono uppercase tracking-[0.12em]">
            Manufacturing. Software. Industrial Expertise.
          </p>
        </div>
      </div>
    </footer>
  );
}
