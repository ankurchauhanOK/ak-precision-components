import TechnicalArt from "@/components/illustrations/TechnicalArt";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { trustedPartners } from "@/data/homepage";

export default function TrustedPartnersSection() {
  return (
    <section
      id="component-families"
      className="jv-shell bg-paper text-ink"
      aria-labelledby="trusted-partners-heading"
    >
      <div className="jv-container pt-16 pb-10 md:pt-[72px] md:pb-9">
        <AnimatedSection>
          <p className="jv-eyebrow text-ink-muted">{trustedPartners.eyebrow}</p>
          <h2
            id="trusted-partners-heading"
            className="jv-display mt-3"
          >
            {trustedPartners.heading}
          </h2>
        </AnimatedSection>
      </div>

      <div className="grid grid-cols-1 gap-[3px] bg-paper sm:grid-cols-2 lg:grid-cols-3">
        {trustedPartners.items.map((item, index) => (
          <AnimatedSection key={item.number} delay={Math.min(index * 0.04, 0.16)}>
            <article className="group relative aspect-[4/3] overflow-hidden bg-[#080b09]">
              <TechnicalArt
                variant={item.art}
                className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_35%,rgba(8,11,9,0.92)_100%)]"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-baseline gap-3 px-5 py-[18px] md:px-[26px] md:py-[22px]">
                <span className="jv-label flex-none text-signal-light">
                  {item.number}
                </span>
                <h3 className="text-[17px] font-medium leading-[1.2] tracking-[-0.01em] text-paper md:text-[19px]">
                  {item.name}
                </h3>
              </div>
              <span className="sr-only">{item.alt}</span>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
