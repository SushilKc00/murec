// Associations.tsx
import { associations } from "@/pages/home/homePageData";
import Eyebrow from "@/components/common/Eyebrow";
import Reveal from "@/components/common/Reveal";
import LogoMarquee from "@/components/common/LogoMarquee";
import AnimatedCounter from "@/components/common/AnimatedCounter";

// Associations.tsx
export default function Associations() {
  return (
    <section className="relative overflow-hidden bg-paper py-12 md:py-32">
      <div className="container-content flex flex-col gap-14">
        <Reveal>
          <div className="grid grid-cols-1 bg-gray-50 border border-gray-100 shadow-ink/10 shadow-sm rounded-2xl md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-4 p-8 md:p-10">
              <span className="flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                <Eyebrow tone="brass">{associations.eyebrow}</Eyebrow>
              </span>
              <h2 className="max-w-xl font-display text-3xl italic leading-[1.15] text-ink md:text-4xl">
                {associations.title}
              </h2>
            </div>

            <div className="flex items-center border-t border-ink/10 p-8 md:border-l md:border-t-0 md:p-10">
              <div className="flex flex-col gap-1">
                <span className="font-display text-6xl font-medium leading-none text-ink">
                  <AnimatedCounter value={associations.logos.length} />+
                </span>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">
                  Trusted associations
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <LogoMarquee logos={associations.logos} />
        </Reveal>
      </div>
    </section>
  );
}
