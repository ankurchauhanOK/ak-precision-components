import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { capacitySection } from "@/data/homepage";

export default function CapacitySection() {
  return (
    <section
      className="jv-shell bg-paper text-ink"
      aria-labelledby="capacity-heading"
    >
      <div className="jv-container pb-16 pt-10 md:pb-[140px] md:pt-10">
        <div className="grid items-start gap-10 xl:grid-cols-[1.35fr_0.95fr] xl:gap-16">
          <AnimatedSection>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-ink">
              <Image
                src={capacitySection.image}
                alt={capacitySection.imageAlt}
                fill
                sizes="(min-width: 1280px) 55vw, 100vw"
                className="object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(8,11,9,0.04),rgba(8,11,9,0.18))]"
                aria-hidden="true"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <span className="jv-label text-ink-muted">Jyoti DX 200</span>
              <span className="jv-label text-ink-muted/70">
                CNC turning centre
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="xl:pt-10">
            <p className="jv-label text-action-green-dark">
              {capacitySection.eyebrow}
            </p>
            <h2
              id="capacity-heading"
              className="mt-4 max-w-[460px] text-[clamp(2rem,3.6vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.028em]"
            >
              {capacitySection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="jv-lede mt-6 max-w-[440px] text-ink-muted">
              {capacitySection.description}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2">
              {capacitySection.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border-b border-line py-5"
                >
                  <span className="jv-label text-ink-muted">{spec.label}</span>
                  <span className="text-[15px] font-medium leading-[1.4] tracking-[-0.01em] text-ink md:text-base">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
