import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { designPhilosophy, designPillars } from "@/pages/home/homePageData";
import SectionHeading from "@/components/common/sections/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/common/Reveal";

function PillarRow({
  pillar,
  index,
  isOpen,
  onToggle,
}: {
  pillar: (typeof designPillars)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-paper/15">
      <button
        onClick={onToggle}
        className="group flex w-full items-center gap-6 py-8 text-left md:gap-10 md:py-10"
      >
        <motion.span
          animate={{
            color: isOpen
              ? "var(--brass-light, #d8b76a)"
              : "rgba(250,248,244,0.35)",
          }}
          transition={{ duration: 0.4 }}
          className="font-mono text-xs uppercase tracking-[0.22em] md:text-sm"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>

        <motion.h3
          animate={{
            x: isOpen ? 12 : 0,
            color: isOpen ? "#faf8f4" : "rgba(250,248,244,0.75)",
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 font-display text-2xl italic leading-tight md:text-4xl"
        >
          {pillar.label}
        </motion.h3>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-paper/20 text-lg text-paper/70 transition-colors group-hover:border-brass-light group-hover:text-brass-light"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-4 pb-10 pl-[3.25rem] md:pl-[4.75rem]">
              <p className="max-w-xl text-base leading-relaxed text-paper/65 md:text-lg">
                {pillar.detail}
              </p>
              <span className="h-px w-12 bg-brass-light/60" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DesignPhilosophy() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-moss py-12 text-paper md:py-32">
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-105 w-105 rounded-full bg-brass/10 blur-[100px]"
        aria-hidden
      />

      {/* ghost watermark, vertical, right edge */}
      <span
        className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none font-display text-[10vw] italic leading-none text-paper/[0.04] lg:block"
        style={{ writingMode: "vertical-rl" }}
        aria-hidden
      >
        {designPhilosophy.eyebrow || "Philosophy"}
      </span>

      <div className="container-content relative flex flex-col gap-16">
        <SectionHeading
          eyebrow={designPhilosophy.eyebrow}
          title={designPhilosophy.title}
          body={designPhilosophy.body}
          tone="paper"
          className="max-w-2xl"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[2px_minmax(0,1fr)] md:gap-10 md:mt-20">
          {/* progress rail — active segment tracks open pillar */}
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 w-px bg-paper/10" />
            <motion.div
              animate={{
                top: `${(openIndex / designPillars.length) * 100}%`,
                height: `${(1 / designPillars.length) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 w-px bg-brass-light"
            />
          </div>

          <Reveal className="flex flex-col border-t border-paper/15">
            {designPillars.map((pillar, i) => (
              <PillarRow
                key={pillar.label}
                pillar={pillar}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <Button href={designPhilosophy.cta.href} variant="ghost" tone="paper">
            {designPhilosophy.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
