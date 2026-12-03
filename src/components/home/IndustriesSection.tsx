import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import { industriesSection } from "@/data/homepage";

export default function IndustriesSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={industriesSection.eyebrow}
          headingLines={industriesSection.headingLines}
          description={industriesSection.description}
        />

        <div className="mt-10 flex flex-wrap justify-center gap-4 lg:mt-14">
          {industriesSection.items.map((item, index) => (
            <AnimatedSection
              key={item.number}
              delay={index * 0.03}
              className="w-full sm:w-[calc(50%-0.5rem)] xl:w-[calc(33.333%-0.667rem)]"
            >
              <Link
                href={industriesSection.href}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white/55 transition-colors duration-200 hover:bg-white/80"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  role="img"
                  aria-label={item.alt}
                >
                  <TechnicalArt
                    variant={item.art}
                    className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-line p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="meta-label text-action-green-dark">{item.number}</span>
                      <h3 className="card-title mt-2 text-ink">{item.name}</h3>
                    </div>
                    <ArrowUpRightIcon
                      className="h-4 w-4 flex-shrink-0 text-ink-muted transition-colors group-hover:text-forest"
                      aria-hidden
                    />
                  </div>
                  <p className="card-description mt-3 text-ink-muted">{item.description}</p>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
