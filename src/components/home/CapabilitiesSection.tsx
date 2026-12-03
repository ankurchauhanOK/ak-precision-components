import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import Button from "@/components/ui/Button";
import { capabilitiesSection } from "@/data/homepage";

export default function CapabilitiesSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={capabilitiesSection.eyebrow}
          headingLines={capabilitiesSection.headingLines}
          description={capabilitiesSection.description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
          {capabilitiesSection.items.map((item, index) => (
            <AnimatedSection key={item.number} delay={index * 0.04}>
              <article className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[24px] border border-line bg-white/55 p-4 md:min-h-[460px] md:p-5">
                <TechnicalArt
                  variant={item.art}
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="meta-label rounded-full border border-line bg-paper/90 px-3 py-2 text-action-green-dark">
                    {item.number}
                  </span>
                  <span className="meta-label text-ink-muted">{item.tags[0]}</span>
                </div>

                <div className="relative z-10 mt-auto rounded-[18px] border border-line bg-paper/95 p-5 md:p-6">
                  <h3 className="card-title text-ink">{item.title}</h3>
                  <p className="card-description mt-3 max-w-[420px] text-ink-muted">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-3 py-1.5 text-[12px] font-medium text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={item.href}
                    aria-label={item.title}
                    className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-forest transition-colors hover:border-forest hover:text-action-green-dark"
                  >
                    <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-8 lg:mt-10">
          <Button href={capabilitiesSection.ctaHref} variant="outline">
            {capabilitiesSection.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
