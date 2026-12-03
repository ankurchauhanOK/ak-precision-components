import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { contactSection } from "@/data/homepage";

export default function ContactSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <AnimatedSection>
            <p className="jv-eyebrow text-ink-muted">{contactSection.eyebrow}</p>
            <h2 className="jv-display mt-4 max-w-[540px] text-ink">
              {contactSection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="jv-lede mt-6 max-w-[540px] text-ink-muted">
              {contactSection.description}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Button href={contactSection.primaryHref} variant="primary" className="w-full sm:flex-1 lg:flex-none">
                {contactSection.primaryCta}
              </Button>
              <Button href={contactSection.secondaryHref} variant="outline" className="w-full sm:flex-1 lg:flex-none">
                {contactSection.secondaryCta}
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
