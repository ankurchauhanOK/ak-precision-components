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
    <footer className="jv-shell rounded-b-[29px] bg-ink text-paper">
      <div className="jv-container border-t border-line-dark py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr] lg:gap-16">
          <div>
            <Link
              href="/"
              className="inline-flex items-baseline text-[22px] font-semibold tracking-[-0.03em]"
            >
              AKPC<span className="text-signal">.</span>
            </Link>
            <p className="mt-1 jv-label text-ink-muted-dark">
              Precision Components
            </p>
            <p className="mt-5 max-w-[300px] text-[13px] leading-[1.65] text-[#b9beb8]">
              Precision component manufacturing, factory software and an
              expanding industrial partner network.
            </p>
            <p className="mt-8 jv-label text-ink-muted-dark">
              Rudrapur · Uttarakhand · India
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4"
            aria-label="Footer"
          >
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h2 className="jv-label text-ink-muted-dark">{title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={`${title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[13px] font-normal leading-[1.5] text-[#d9d6cc] transition-colors hover:text-paper"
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

        <div className="mt-12 flex flex-col gap-3 border-t border-line-dark pt-6 text-[11px] text-ink-muted-dark sm:flex-row sm:items-center sm:justify-between md:mt-16">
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
