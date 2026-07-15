// src/pages/home/components/sections/collection/Collection.tsx
import { collection, hero } from "@/pages/home/homePageData";
import Button from "@/components/ui/Button";
import Reveal from "@/components/common/Reveal";
import { useScrollScale } from "@/hooks/useScrollScale";
import SectionHeading from "@/components/common/sections/SectionHeading";

export default function Collection() {
  const { ref, scale } = useScrollScale<HTMLDivElement>({
    fromScale: 3,
    toScale: 1,
  });

  return (
    <section className="relative overflow-hidden bg-paper py-16 md:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-brass/10 blur-[130px]"
        aria-hidden
      />

      <div className="container-content relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={collection.eyebrow}
            title={collection.title}
            body={collection.body}
            className="max-w-md"
          />

          <Reveal delay={0.28} className="mt-10 inline-block">
            <Button href={collection.cta.href} variant="primary" tone="ink">
              {collection.cta.label}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative">
            <span className="absolute -left-3 -top-3 z-10 h-5 w-px bg-brass/50 md:-left-4 md:-top-4" />
            <span className="absolute -left-3 -top-3 z-10 h-px w-5 bg-brass/50 md:-left-4 md:-top-4" />
            <span className="absolute -bottom-3 -right-3 z-10 h-5 w-px bg-brass/50 md:-bottom-4 md:-right-4" />
            <span className="absolute -bottom-3 -right-3 z-10 h-px w-5 bg-brass/50 md:-bottom-4 md:-right-4" />

            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-ink ring-1 ring-ink/10 md:aspect-[16/11]">
              <div
                ref={ref}
                className="absolute inset-0 will-change-transform"
                style={{ transform: `scale(${scale})` }}
              >
                <img
                  src={hero.media}
                  alt="MUREC Collection"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-ink/65 via-transparent to-ink/10" />
              <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-brass/40 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute bottom-6 left-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/80">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
                </span>
                Forest Walk, Noida Sector 136
              </div>

              <span className="absolute bottom-6 right-6 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40">
                01 / 01
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
