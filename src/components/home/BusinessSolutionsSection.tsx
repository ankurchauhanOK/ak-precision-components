import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { businessSolutions } from "@/data/homepage";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function BusinessSolutionsSection() {
  return (
    <section
      id="solutions"
      className="jv-shell bg-paper text-ink"
      aria-labelledby="solutions-heading"
    >
      <div className="jv-container py-16 md:py-[140px]">
        <SectionHeader
          headingId="solutions-heading"
          eyebrow={businessSolutions.eyebrow}
          headingLines={businessSolutions.headingLines}
          description={businessSolutions.description}
          headingClassName="text-ink"
        />

        <div className="mt-12 grid grid-cols-1 border-t border-line lg:grid-cols-2 md:mt-16">
          {businessSolutions.items.map((item, index) => (
            <AnimatedSection
              key={item.number}
              delay={Math.min(index * 0.08, 0.16)}
              className={`flex flex-col border-b border-line pb-10 pt-8 md:pb-12 md:pt-10 ${
                index === 0
                  ? "lg:border-r lg:pr-10 xl:pr-16"
                  : "lg:pl-10 xl:pl-16"
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span className="jv-label text-action-green-dark">
                  {item.number}
                </span>
                <h3 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.025em]">
                  {item.title}
                </h3>
              </div>
              <p className="jv-lede mt-4 max-w-[420px] text-ink-muted">
                {item.description}
              </p>

              <ul className="mt-8 border-t border-line">
                {item.links.map((link) => (
                  <li key={`${item.number}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-4 border-b border-line py-3.5 text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors hover:text-action-green-dark"
                    >
                      {link.label}
                      <span className="text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        <ArrowIcon />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={item.href}
                className="group mt-7 inline-flex items-center gap-2.5 self-start text-sm font-medium text-ink"
              >
                {item.cta}
                <span
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.1}>
          <Link
            href={businessSolutions.smartFactory.href}
            className="group mt-10 flex flex-col gap-5 border-y border-line py-6 transition-colors hover:border-ink/30 md:mt-14 md:flex-row md:items-center md:justify-between md:py-7"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
              <span className="jv-label whitespace-nowrap text-action-green-dark">
                {businessSolutions.smartFactory.label}
              </span>
              <p className="max-w-[520px] text-[16px] font-medium leading-[1.4] tracking-[-0.01em]">
                {businessSolutions.smartFactory.description}
              </p>
            </div>
            <span className="inline-flex flex-none items-center gap-2.5 text-sm font-medium">
              Explore Smart Factory
              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </span>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
