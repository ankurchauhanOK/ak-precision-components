"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { hero } from "@/data/smartFactory";

const colorClass: Record<string, string> = {
  forest: "text-forest",
  "deep-forest": "text-deep-forest",
  "action-green": "text-action-green",
  sage: "text-sage",
  "sage-hero": "text-[#6f887b]",
};

function HeadlineLine({ segments }: { segments: { text: string; color: string }[] }) {
  return (
    <>
      {segments.map((s, i) => (
        <span key={i} className={colorClass[s.color] ?? "text-deep-forest"}>
          {s.text}
        </span>
      ))}
    </>
  );
}

export default function HeroSection() {
  return (
    <section className="jv-shell bg-paper pb-16 pt-14 md:pb-20 md:pt-20 xl:pb-24 xl:pt-24">
      <div className="jv-container">
        <div className="flex flex-col items-start text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="section-label text-ink-muted"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 max-w-[820px] text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-deep-forest sm:text-[clamp(38px,5vw,52px)] sm:leading-[1.08] sm:tracking-[-0.028em] md:mt-6"
          >
            {hero.headline.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                <HeadlineLine segments={line} />
              </Fragment>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex w-full flex-col gap-3 md:mt-10 md:flex-row md:gap-4"
          >
            <Button href={hero.ctaHref} variant="primary" className="w-full md:w-auto">
              {hero.cta}
            </Button>
            <Button href={hero.ctaSecondaryHref} variant="outline" className="w-full md:w-auto">
              {hero.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
