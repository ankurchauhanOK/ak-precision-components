import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import { qualitySection } from "@/data/homepage";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function QualitySection() {
  return (
    <section
      id="quality"
      className="jv-shell bg-ink text-paper"
      aria-labelledby="quality-heading"
    >
      <div className="jv-container py-16 md:py-[140px]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-24">
          <AnimatedSection>
            <p className="jv-eyebrow text-ink-muted-dark">
              {qualitySection.eyebrow}
            </p>
            <h2
              id="quality-heading"
              className="jv-display mt-4 max-w-[520px] text-paper"
            >
              {qualitySection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="jv-lede mt-6 max-w-[460px] text-[#d9d6cc]">
              {qualitySection.description}
            </p>
            <Link
              href={qualitySection.ctaHref}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-line-dark px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-paper/[0.08]"
            >
              {qualitySection.cta}
              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line-dark bg-[#080b09]">
              <TechnicalArt
                variant="inspection"
                className="absolute inset-0 h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_55%,rgba(8,11,9,0.85)_100%)]"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-3 px-5 py-5 md:px-7 md:py-6">
                <div>
                  <p className="jv-label text-signal-light">Dimensional verification</p>
                  <p className="mt-1.5 text-[15px] font-medium leading-[1.3] tracking-[-0.01em] text-paper">
                    Measured against the customer drawing.
                  </p>
                </div>
                <p className="jv-label text-ink-muted-dark">
                  QC / 05
                </p>
              </div>
              <span className="sr-only">{qualitySection.alt}</span>
            </div>
          </AnimatedSection>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-16 xl:grid-cols-4">
          {qualitySection.cards.map((card, index) => (
            <AnimatedSection
              key={card.number}
              delay={Math.min(index * 0.05, 0.15)}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-line-dark bg-ink-soft">
                <div className="relative aspect-[16/9] border-b border-line-dark bg-[#080b09]">
                  <TechnicalArt
                    variant={card.art}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="jv-label text-signal-light">
                      {card.number}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-signal/70"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-[19px] font-medium leading-[1.2] tracking-[-0.015em] text-paper">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.55] text-ink-muted-dark">
                    {card.description}
                  </p>

                  <dl className="mt-auto pt-5">
                    {card.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 border-t border-line-dark py-2.5"
                      >
                        <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted-dark/70">
                          {row.label}
                        </dt>
                        <dd className="text-right text-[11px] font-medium leading-[1.4] text-[#d9d6cc]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-10 flex justify-end md:mt-12">
          <Link
            href="/manufacturing/quality"
            className="group inline-flex items-center gap-3 rounded-full border border-line-dark px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-paper/[0.08]"
          >
            Quality &amp; compliance details
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
