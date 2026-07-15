import { motion, useAnimation } from "framer-motion";

import { partners } from "@/pages/home/homePageData";
import SectionHeading from "@/components/common/sections/SectionHeading";
import { useEffect, useState } from "react";

const leftCards = partners.items.filter((_, i) => i % 2 === 0);
const rightCards = partners.items.filter((_, i) => i % 2 !== 0);

function PartnerCard({ item }: { item: (typeof partners.items)[number] }) {
  return (
    <article
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-paper/10
        bg-ink-soft
        p-8
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-paper/20
      "
    >
      {/* Glow */}
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Quote */}
      <span className="absolute left-6 top-2 font-display text-7xl text-paper/5">
        "
      </span>

      <p className="relative mt-10 text-lg leading-8 text-paper/90">
        {item.quote}
      </p>

      <div className="mt-10 flex items-center gap-4">
        <img
          src={item.avatar}
          alt={item.name}
          className="h-14 w-14 rounded-full object-cover"
        />

        <div>
          <h4 className="font-semibold">{item.name}</h4>

          <p className="mt-1 font-mono text-xs uppercase tracking-[0.15em] text-paper/50">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

function InfiniteColumn({
  items,
  direction,
}: {
  items: typeof partners.items;
  direction: "up" | "down";
}) {
  const controls = useAnimation();
  const [paused, setPaused] = useState(false);

  const duplicated = [...items, ...items];

  useEffect(() => {
    if (paused) {
      controls.stop();
      return;
    }

    controls.start({
      y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        duration: 24,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [paused, controls, direction]);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div animate={controls} className="flex flex-col gap-6">
        {duplicated.map((item, index) => (
          <PartnerCard key={`${item.name}-${index}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="relative overflow-hidden bg-ink md:py-32 py-16 text-paper">
      <div className="container-content">
        <div className="grid gap-20 lg:grid-cols-[380px_minmax(0,1fr)]">
          {/* LEFT */}
          <div className="lg:sticky lg:top-32 h-fit">
            <SectionHeading
              eyebrow={partners.eyebrow}
              title={partners.title}
              tone="paper"
            />

            <p className="mt-6 max-w-sm text-paper/60 leading-8">
              We partner with ambitious founders and companies to build
              thoughtful digital experiences that scale with confidence.
            </p>
          </div>

          {/* RIGHT */}
          <div className="relative h-200 overflow-hidden">
            {/* Fade Top */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-32 bg-linear-to-b from-ink to-transparent" />

            {/* Fade Bottom */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-32 bg-linear-to-t from-ink to-transparent" />

            <div className="grid h-full md:grid-cols-2 gap-10">
              <InfiniteColumn items={leftCards} direction="up" />

              <InfiniteColumn items={rightCards} direction="down" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
