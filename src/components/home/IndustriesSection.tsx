import Link from "next/link";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { industriesSection } from "@/data/homepage";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="jv-shell bg-ink pt-10 pb-14 text-paper md:pt-10 md:pb-[140px]"
      aria-labelledby="industries-heading"
    >
      <div className="jv-container mb-14 md:mb-[72px]">
        <SectionHeader
          headingId="industries-heading"
          eyebrow={industriesSection.eyebrow}
          headingLines={industriesSection.headingLines}
          description={industriesSection.description}
          dark
          headingClassName="text-paper"
        />
      </div>

      <div className="grid grid-cols-1 border-t border-line-dark sm:grid-cols-2 xl:grid-cols-5">
        {industriesSection.items.map((item, index) => (
          <AnimatedSection
            key={item.number}
            delay={Math.min(index * 0.05, 0.2)}
            className={
              index === industriesSection.items.length - 1
                ? "sm:col-span-2 xl:col-span-1"
                : ""
            }
          >
            <Link
              href={industriesSection.href}
              className="group flex h-full flex-col gap-4 border-b border-line-dark px-6 pb-7 pt-8 transition-colors duration-300 hover:bg-paper/[0.04] sm:border-r sm:px-7 xl:border-b-0"
              aria-label={`${item.name} — ${item.description}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="jv-label text-ink-muted-dark">
                  {item.number} / {item.name}
                </span>
                <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full border border-line-dark text-paper transition-[background-color,border-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                  <ArrowIcon />
                </span>
              </div>
              <h3 className="max-w-[240px] text-[17px] font-medium leading-[1.25] tracking-[-0.015em] text-paper xl:text-[18px]">
                {item.description}
              </h3>
              <div className="relative mt-auto aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#080b09]">
                <TechnicalArt
                  variant={item.art}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.05]"
                />
              </div>
              <span className="sr-only">{item.alt}</span>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
