import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { capabilitiesSection } from "@/data/homepage";

const sizeClass: Record<string, string> = {
  large: "lg:col-span-7 lg:min-h-[540px]",
  small: "lg:col-span-5 lg:min-h-[540px]",
  half: "lg:col-span-6 lg:min-h-[360px]",
};

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      className="h-3.5 w-3.5"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="jv-shell jv-section bg-ink text-paper"
      aria-labelledby="capabilities-heading"
    >
      <div className="jv-container">
        <SectionHeader
          headingId="capabilities-heading"
          eyebrow={capabilitiesSection.eyebrow}
          headingLines={capabilitiesSection.headingLines}
          description={capabilitiesSection.description}
          dark
          className="mb-14 md:mb-[72px]"
          headingClassName="text-paper"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {capabilitiesSection.items.map((item, index) => (
            <AnimatedSection
              key={item.number}
              delay={Math.min(index * 0.06, 0.18)}
              className={sizeClass[item.size]}
            >
              <Link
                href={item.href}
                className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px] border border-line-dark bg-ink-soft p-6 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 md:p-8"
              >
                <TechnicalArt
                  variant={item.art}
                  className="absolute inset-0 h-full w-full opacity-80 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04] group-hover:opacity-100"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_32%,rgba(8,11,9,0.9)_100%)]"
                  aria-hidden="true"
                />
                <span className="jv-label absolute left-6 top-6 z-10 text-ink-muted-dark md:left-8 md:top-7">
                  {item.number}
                </span>
                <span className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line-dark text-paper transition-[background-color,border-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink md:right-7 md:top-7">
                  <ArrowIcon />
                </span>

                <div className="relative z-10">
                  <h3 className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-medium leading-[1.1] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[420px] text-sm leading-[1.55] text-[#d9d6cc]">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line-dark px-2.5 py-[5px] font-mono text-[10px] uppercase leading-[1.4] tracking-[0.1em] text-ink-muted-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="sr-only">{item.alt}</span>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-10 flex justify-end md:mt-12">
          <Link
            href={capabilitiesSection.ctaHref}
            className="group inline-flex items-center gap-3 rounded-full border border-line-dark px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-paper/[0.08]"
          >
            {capabilitiesSection.cta}
            <span
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
