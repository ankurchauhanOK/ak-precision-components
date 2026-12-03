import AnimatedSection from "@/components/ui/AnimatedSection";

type SectionHeaderProps = {
  eyebrow: string;
  headingLines: string[];
  description?: string;
  dark?: boolean;
  className?: string;
  headingClassName?: string;
  headingId?: string;
};

export default function SectionHeader({
  eyebrow,
  headingLines,
  description,
  dark = false,
  className = "",
  headingClassName = "",
  headingId,
}: SectionHeaderProps) {
  return (
    <AnimatedSection className={className}>
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr] xl:items-start xl:gap-10">
        <div>
          <p
            className={`jv-eyebrow ${
              dark ? "text-ink-muted-dark" : "text-ink-muted"
            }`}
          >
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className={`jv-display mt-4 max-w-[560px] ${
              dark ? "text-paper" : "text-ink"
            } ${headingClassName}`}
          >
            {headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>
        {description ? (
          <div className="xl:pt-9">
            <p
              className={`jv-lede max-w-[460px] ${
                dark ? "text-[#d9d6cc]" : "text-ink-muted"
              }`}
            >
              {description}
            </p>
          </div>
        ) : null}
      </div>
    </AnimatedSection>
  );
}
