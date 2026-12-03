import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/home/editorial/SectionHeader";
import { businessSolutions } from "@/data/homepage";

export default function BusinessSolutionsSection() {
  return (
    <section className="jv-shell jv-section border-t border-line bg-paper">
      <div className="jv-container">
        <SectionHeader
          eyebrow={businessSolutions.eyebrow}
          headingLines={businessSolutions.headingLines}
          description={businessSolutions.description}
        />

        <div className="mt-10 grid gap-x-12 gap-y-10 lg:mt-14 lg:grid-cols-2">
          {businessSolutions.items.map((item, index) => (
            <AnimatedSection key={item.number} delay={index * 0.04}>
              <article className="flex h-full flex-col border-t border-line pt-6">
                <span className="meta-label text-action-green-dark">{item.number}</span>
                <h3 className="section-title mt-5 text-[26px] text-ink">{item.title}</h3>
                <p className="card-description mt-4 max-w-[420px] text-ink-muted">
                  {item.description}
                </p>
                <ul className="mt-7">
                  {item.links.map((link) => (
                    <li key={link.label} className="border-t border-line">
                      <Link
                        href={link.href}
                        className="flex items-center justify-between gap-4 py-3.5 text-[15px] font-medium text-ink transition-colors hover:text-forest"
                      >
                        {link.label}
                        <ArrowUpRightIcon className="h-4 w-4 text-ink-muted" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-forest transition-colors hover:text-action-green-dark"
                >
                  {item.cta}
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 rounded-[24px] border border-line bg-white/55 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8 lg:mt-14">
            <div>
              <p className="meta-label text-ink-muted">{businessSolutions.smartFactory.label}</p>
              <p className="card-description mt-2 max-w-[560px] text-ink">
                {businessSolutions.smartFactory.description}
              </p>
            </div>
            <Link
              href={businessSolutions.smartFactory.href}
              className="inline-flex flex-shrink-0 items-center gap-2 text-[15px] font-medium text-forest transition-colors hover:text-action-green-dark"
            >
              {businessSolutions.smartFactory.label}
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
