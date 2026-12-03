import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { processSection } from "@/data/homepage";

export default function ProcessSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={processSection.eyebrow}
          headingLines={processSection.headingLines}
          description={processSection.description}
        />

        <div className="mt-10 overflow-hidden rounded-[24px] border border-line bg-line lg:mt-14">
          <div className="grid gap-px md:grid-cols-2">
            {processSection.steps.map((step, index) => (
              <AnimatedSection
                key={step.number}
                delay={index * 0.04}
                className="flex min-h-[240px] flex-col bg-paper p-6 md:min-h-[280px] md:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="meta-label text-action-green-dark">{step.number}</span>
                  <span className="h-px w-8 bg-line" aria-hidden />
                </div>
                <h3 className="card-title mt-8 max-w-[220px] text-ink">{step.title}</h3>
                <p className="card-description mt-4 text-ink-muted">{step.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
