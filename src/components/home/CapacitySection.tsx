import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { capacitySection } from "@/data/homepage";

export default function CapacitySection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={capacitySection.eyebrow}
          headingLines={capacitySection.headingLines}
          description={capacitySection.description}
        />

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <AnimatedSection>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[18px] border border-line bg-paper-deep lg:min-h-[440px]">
              <Image
                src={capacitySection.image}
                alt={capacitySection.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <dl className="h-full">
              {capacitySection.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-center gap-1 border-t border-line py-5 first:border-t-0 first:pt-0 lg:min-h-[110px]"
                >
                  <dt className="meta-label text-ink-muted">{spec.label}</dt>
                  <dd className="text-[17px] font-medium leading-[1.5] text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
