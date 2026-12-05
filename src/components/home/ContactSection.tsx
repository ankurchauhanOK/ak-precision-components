import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { contactSection } from "@/data/homepage";

export default function ContactSection() {
  return (
    <section className="jv-shell border-t border-line bg-paper py-10 md:py-14">
      <div className="jv-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <AnimatedSection className="max-w-[520px]">
            <p className="jv-eyebrow text-ink-muted">{contactSection.eyebrow}</p>
            <h2 className="jv-display mt-4 max-w-[520px] text-ink">
              {contactSection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.65] text-ink-muted md:text-base">
              {contactSection.description}
            </p>
          </AnimatedSection>

          <AnimatedSection
            delay={0.05}
            className="flex flex-col gap-3 sm:flex-row lg:w-[248px] lg:shrink-0 lg:flex-col"
          >
            <Button
              href={contactSection.primaryHref}
              variant="primary"
              className="w-full sm:flex-1 lg:flex-none"
            >
              {contactSection.primaryCta}
            </Button>
            <Button
              href={contactSection.secondaryHref}
              variant="softGhost"
              arrow
              className="w-full sm:flex-1 lg:flex-none"
            >
              {contactSection.secondaryCta}
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
