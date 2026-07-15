import { legacy, timeline } from "@/pages/home/homePageData";
import SectionHeading from "@/components/common/sections/SectionHeading";
import GrowthLine from "@/components/common/GrowthLine";
import Button from "@/components/ui/Button";
import Reveal from "@/components/common/Reveal";
import AnimatedCounter from "@/components/common/AnimatedCounter";

export default function Legacy() {
  return (
    <section
      id="legacy"
      className="relative overflow-hidden bg-paper md:py-32 py-12"
    >
      <span className=" pointer-events-none absolute right-[-5%] top-[-8%] font-display text-[30vw] leading-none text-ink/[0.03]">
        78
      </span>

      <div className="container-content relative">
        {/* Heading */}

        <div className="max-w-3xl">
          <SectionHeading
            eyebrow={legacy.eyebrow}
            title={legacy.title}
            body={legacy.body}
          />
        </div>

        {/* Editorial Layout */}

        <div className="mt-24 grid gap-20 lg:grid-cols-2 items-center">
          {/* LEFT */}

          <Reveal>
            <div className="relative">
              <div className="group relative overflow-hidden rounded-sm">
                <img
                  src={legacy.image}
                  className="
                h-[650px]
                w-full
                object-cover
                duration-[1800ms]
                group-hover:scale-110
              "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />

                <div className="absolute inset-0 ring-1 ring-brass/40 ring-inset" />
              </div>

              {/* Floating Card */}

              <div
                className="
            absolute
            -bottom-10
            -right-10
            bg-paper/90
            backdrop-blur-xl
            border
            border-brass/20
            p-8
            shadow-2xl
          "
              >
                <AnimatedCounter
                  value={78}
                  suffix="+"
                  className="font-display text-6xl"
                />

                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ink/60">
                  YEARS OF LEGACY
                </p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT */}

          <Reveal delay={0.2}>
            <div className="space-y-16">
              <div>
                <span className="text-brass text-7xl font-display leading-none">
                  “
                </span>

                <p
                  className="
                -mt-6
                font-display
                text-4xl
                italic
                leading-tight
              "
                >
                  {legacy.quote}
                </p>

                <span
                  className="
                mt-8
                block
                text-xs
                uppercase
                tracking-[0.3em]
                text-ink/50
              "
                >
                  The Madhusudhan Family Oath
                </span>
              </div>

              <div className="h-px bg-linear-to-r from-brass via-ink/20 to-transparent" />

              <div>
                <h4 className="font-display text-3xl mb-6">
                  Crafting Excellence Since 1948
                </h4>

                <p className="text-lg leading-8 text-ink/70">
                  Every generation has strengthened our commitment to
                  craftsmanship, precision and timeless luxury. What began as a
                  small family business continues today with the same values
                  that built our reputation.
                </p>
              </div>

              <Button href={legacy.cta.href} variant="primary" tone="ink">
                Explore Our Journey
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}

        <Reveal delay={0.4}>
          <div className="md:mt-32 mt-12 rounded-sm border border-ink/10 bg-white/40 p-12 shadow-[0_30px_80px_rgba(0,0,0,.05) ">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-brass">
                  JOURNEY
                </p>

                <h3 className="mt-2 font-display text-4xl">Milestones</h3>
              </div>

              <span className="text-sm text-ink/40">1948 — Today</span>
            </div>

            <GrowthLine markers={timeline} tone="ink" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
