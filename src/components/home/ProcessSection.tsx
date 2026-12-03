import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { processSection } from "@/data/homepage";

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="jv-shell bg-paper pb-16 text-ink md:pb-28"
      aria-labelledby="process-heading"
    >
      <div className="jv-container pt-16 pb-12 md:pt-24 md:pb-16">
        <SectionHeader
          headingId="process-heading"
          eyebrow={processSection.eyebrow}
          headingLines={processSection.headingLines}
          description={processSection.description}
          headingClassName="text-ink"
        />
      </div>

      <AnimatedSection className="relative border-t border-line">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0"
          aria-hidden="true"
        >
          <span className="jv-scan-dot absolute top-[-2px] block h-[5px] w-[5px] rounded-full bg-signal" />
        </div>

        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {processSection.steps.map((step, index) => (
            <div
              key={step.number}
              className="flex min-h-[260px] flex-col bg-paper px-6 py-10 md:min-h-[320px] md:px-8 md:py-12 xl:min-h-[360px] xl:px-7 xl:py-14"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="jv-label text-ink-muted">{step.number}</p>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-signal/70"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-12 max-w-[250px] text-[clamp(1.35rem,1.7vw,1.625rem)] font-medium leading-[1.12] tracking-[-0.02em] md:mt-16">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[290px] text-[14px] leading-[1.6] text-ink-muted">
                {step.description}
              </p>
              <span className="mt-auto pt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted/55">
                {String(index + 1).padStart(2, "0")} / 04
              </span>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
