import { ShieldCheck, Gem, Eye, Sparkles, ArrowUpRight } from "lucide-react";
import { principles } from "@/pages/home/homePageData";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
// import type { PrincipleItem } from "@/types/content";
import SectionHeading from "@/components/common/sections/SectionHeading";

const icons = {
  shield: ShieldCheck,
  gem: Gem,
  eye: Eye,
  spark: Sparkles,
};

export default function Principles() {
  return (
    <section className="relative overflow-hidden bg-ink py-12 text-paper md:py-32">
      <div
        className="pointer-events-none absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-brass/[0.06] blur-[140px]"
        aria-hidden
      />

      <div className="container-content relative flex flex-col gap-16 md:gap-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={principles.eyebrow}
            title={principles.title}
            body={principles.body}
            tone="paper"
            className="max-w-2xl"
          />
          <Reveal delay={0.2} className="shrink-0">
            <Button href={principles.cta.href} variant="link" tone="paper">
              {principles.cta.label}
            </Button>
          </Reveal>
        </div>

        <div className="border-t border-paper/10">
          {principles.items.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <Reveal key={item.title} delay={0.08 + i * 0.07}>
                <a
                  href={principles.cta.href}
                  className="group relative flex flex-col gap-6 border-b border-paper/10 py-9 transition-colors duration-500 hover:bg-paper/[0.025] md:flex-row md:items-center md:gap-10 md:py-11"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none font-display text-[7rem] font-medium italic leading-none text-paper opacity-[0.035] transition-all duration-500 group-hover:opacity-[0.07] md:text-[9rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-6 md:w-64 md:shrink-0">
                    <span className="font-mono text-xs text-brass/70">
                      {item.index}
                    </span>

                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-all duration-500 group-hover:border-brass/60 group-hover:bg-brass/10 group-hover:text-brass-light">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>

                    <h3 className="font-display text-2xl italic leading-none text-paper transition-transform duration-500 group-hover:translate-x-1 md:text-[1.75rem]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="relative max-w-md text-sm leading-relaxed text-paper/55 md:text-base">
                    {item.description}
                  </p>

                  <span className="relative ml-auto hidden shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-paper/40 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:flex md:-translate-x-2">
                    Explore
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      className="text-brass-light"
                    />
                  </span>

                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brass transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
