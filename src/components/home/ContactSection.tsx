import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { contactSection } from "@/data/homepage";
import { site } from "@/data/smartFactory";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="jv-shell bg-ink text-paper"
      aria-labelledby="contact-heading"
    >
      <div className="jv-container pt-16 pb-14 md:pt-[140px] md:pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start lg:gap-16">
          <AnimatedSection>
            <p className="jv-eyebrow text-ink-muted-dark">
              {contactSection.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="jv-display mt-4 max-w-[720px] text-[clamp(2.25rem,4.8vw,4.5rem)] text-paper"
            >
              {contactSection.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <p className="jv-lede max-w-[400px] text-[#d9d6cc]">
              {contactSection.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={contactSection.primaryHref}
                className="group inline-flex items-center gap-3 rounded-full bg-signal px-6 py-4 text-sm font-medium text-ink transition-colors hover:bg-signal-light"
              >
                {contactSection.primaryCta}
                <span
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
              <Link
                href={contactSection.secondaryHref}
                className="inline-flex items-center gap-3 rounded-full border border-line-dark px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-paper/[0.08]"
              >
                {contactSection.secondaryCta}
              </Link>
            </div>
          </AnimatedSection>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p className="jv-label text-ink-muted-dark">{site.location}</p>
          <p className="jv-label text-ink-muted-dark">{site.tagline}</p>
        </div>
      </div>
    </section>
  );
}
