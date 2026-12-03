import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import TechnicalArt from "@/components/illustrations/TechnicalArt";
import { qualitySection } from "@/data/homepage";

export default function QualitySection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <AnimatedSection>
            <p className="jv-eyebrow text-ink-muted">{qualitySection.eyebrow}</p>
            <h2 className="jv-display mt-4 max-w-[480px] text-ink">
              {qualitySection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="jv-lede mt-6 max-w-[520px] text-ink-muted">
              {qualitySection.description}
            </p>
            <div className="mt-8">
              <Button href={qualitySection.ctaHref} variant="outline">
                {qualitySection.cta}
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div className="overflow-hidden rounded-[18px] border border-line">
              <div
                className="relative aspect-[16/10]"
                role="img"
                aria-label={qualitySection.alt}
              >
                <TechnicalArt
                  variant="inspection"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="border-t border-line bg-paper px-4 py-3">
                <p className="meta-label text-ink-muted">{qualitySection.eyebrow}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
          {qualitySection.cards.map((card, index) => (
            <AnimatedSection key={card.number} delay={index * 0.03}>
              <article className="h-full overflow-hidden rounded-[24px] border border-line bg-white/55">
                <div className="relative aspect-[16/7]" aria-hidden>
                  <TechnicalArt
                    variant={card.art}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="border-t border-line p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="card-title text-ink">{card.title}</h3>
                    <span className="meta-label text-action-green-dark">{card.number}</span>
                  </div>
                  <p className="card-description mt-3 text-ink-muted">{card.description}</p>
                  <dl className="mt-5">
                    {card.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-6 border-t border-line py-2.5"
                      >
                        <dt className="meta-label text-ink-muted">{row.label}</dt>
                        <dd className="text-right text-[14px] font-medium text-ink">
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
      </div>
    </section>
  );
}
