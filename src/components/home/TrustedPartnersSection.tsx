import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import { trustedPartners } from "@/data/homepage";

export default function TrustedPartnersSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={trustedPartners.eyebrow}
          headingLines={[trustedPartners.heading]}
          description={trustedPartners.intro}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {trustedPartners.items.map((item, index) => (
            <AnimatedSection key={item.number} delay={index * 0.03}>
              <article className="group overflow-hidden rounded-[24px] border border-line bg-white/55">
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  role="img"
                  aria-label={item.alt}
                >
                  <TechnicalArt
                    variant={item.art}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-line bg-paper/90 px-5 py-4">
                  <h3 className="card-title text-ink">{item.name}</h3>
                  <span className="meta-label text-action-green-dark">{item.number}</span>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
