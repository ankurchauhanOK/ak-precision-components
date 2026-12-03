import { manufacturingHighlights } from "@/data/homepage";

export default function ManufacturingHighlights() {
  return (
    <section
      className="jv-shell bg-paper text-ink"
      aria-label="Manufacturing highlights"
    >
      <div className="border-t border-line">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {manufacturingHighlights.map((item, index) => (
            <div
              key={item.label}
              className={`flex min-h-[190px] flex-col justify-between gap-8 px-6 py-10 md:min-h-[252px] md:px-8 md:py-14 ${
                index > 0 ? "border-t border-line md:border-l md:border-t-0" : ""
              }`}
            >
              <p className="text-[clamp(3rem,5.2vw,4rem)] font-medium leading-none tracking-[-0.05em]">
                {item.label}
              </p>
              <div className="md:min-h-[76px]">
                <p className="jv-label max-w-[220px] uppercase text-ink-muted">
                  {item.description}
                </p>
                <p className="mt-2 text-[13px] font-normal text-ink-muted/80">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
