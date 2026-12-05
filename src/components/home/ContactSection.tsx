import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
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
            className="flex flex-col gap-3 sm:flex-row sm:items-center lg:w-[250px] lg:shrink-0 lg:flex-col lg:items-start"
          >
            <Button
              href={contactSection.primaryHref}
              variant="primary"
              className="w-full sm:flex-1 lg:w-[210px] lg:flex-none"
            >
              {contactSection.primaryCta}
            </Button>
            <Link
              href={contactSection.secondaryHref}
              className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-white/40 pl-6 pr-1.5 text-[15px] font-medium text-forest transition-colors duration-200 hover:border-ink/20 hover:bg-white/70 sm:w-[250px] lg:w-[250px]"
            >
              {contactSection.secondaryCta}
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-action-green text-white transition-colors duration-200 group-hover:bg-action-green-dark"
              >
                <ArrowUpRightIcon className="h-[18px] w-[18px]" />
              </span>
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
