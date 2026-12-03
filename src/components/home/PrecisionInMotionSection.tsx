"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import VideoPlayer from "@/components/ui/VideoPlayer";
import { videoStory } from "@/data/smartFactory";

export default function PrecisionInMotionSection() {
  return (
    <section className="jv-shell border-t border-line bg-paper">
      <div className="jv-container py-10 md:py-14 xl:py-16">
        <div className="flex flex-col items-center text-center">
          <AnimatedSection className="w-full">
            <div className="mx-auto w-full max-w-[860px]">
              <VideoPlayer src={videoStory.videoSrc} />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:mt-7">
              {videoStory.steps.map((step, i) => (
                <span key={step} className="flex items-center gap-3">
                  <span className="meta-label text-ink-muted">{step}</span>
                  {i < videoStory.steps.length - 1 && (
                    <span className="text-action-green" aria-hidden>
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
