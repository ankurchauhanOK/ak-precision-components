import AnimatedSection from "@/components/ui/AnimatedSection";
import { manufacturingHighlights } from "@/data/homepage";

export default function ManufacturingHighlights() {
  return (
    <section
      className="jv-shell border-t border-line bg-paper text-ink"
      aria-label="Manufacturing highlights"
    >
      <div className="jv-container">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {manufacturingHighlights.map((item, index) => (
            <AnimatedSection
              key={item.label}
              delay={index * 0.04}
              className={`flex min-h-[190px] flex-col justify-between gap-10 py-10 md:min-h-[240px] md:py-12 ${
                index > 0
                  ? "border-t border-line md:border-l md:border-t-0 md:pl-8"
                  : "md:pr-8"
              }`}
            >
              <p className="text-[clamp(2.75rem,4.4vw,3.25rem)] font-semibold leading-none tracking-[-0.05em] text-deep-forest">
                {item.label}
              </p>
              <div className="md:min-h-[76px]">
                <p className="card-description max-w-[240px] text-ink">
                  {item.description}
                </p>
                <p className="meta-label mt-3 text-ink-muted/80">{item.detail}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
