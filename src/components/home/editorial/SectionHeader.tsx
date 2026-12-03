import AnimatedSection from "@/components/ui/AnimatedSection";

type SectionHeaderProps = {
  eyebrow: string;
  headingLines: string[];
  description?: string;
  className?: string;
  headingClassName?: string;
  headingId?: string;
};

export default function SectionHeader({
  eyebrow,
  headingLines,
  description,
  className = "",
  headingClassName = "",
  headingId,
}: SectionHeaderProps) {
  return (
    <AnimatedSection className={className}>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
        <div>
          <p className="jv-eyebrow text-ink-muted">{eyebrow}</p>
          <h2
            id={headingId}
            className={`jv-display mt-4 max-w-[560px] text-ink ${headingClassName}`}
          >
            {headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>
        {description ? (
          <div className="lg:pt-1">
            <p className="jv-lede max-w-[460px] text-ink-muted">{description}</p>
          </div>
        ) : null}
      </div>
    </AnimatedSection>
  );
}
