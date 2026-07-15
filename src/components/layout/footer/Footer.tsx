import { useRef } from "react";
import { motion, useMotionValue, useSpring, useInView } from "framer-motion";

import { footer, logo } from "@/pages/home/homePageData";
import Reveal from "@/components/common/Reveal";

function MagneticLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.4);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}

function Marquee() {
  const words = Array.from({ length: 8 }).map((_, i) => (
    <span key={i} className="flex items-center gap-8">
      <span className="font-display text-lg text-paper/30">
        {footer.copyright.replace(/[©0-9]/g, "").trim() || "MUREC"}
      </span>
      <span className="text-brass/60">✦</span>
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-paper/10 py-5">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
        className="flex w-max gap-8"
      >
        {[...words, ...words]}
      </motion.div>
    </div>
  );
}

export default function Footer() {
  const wordmarkRef = useRef(null);
  const wordmarkInView = useInView(wordmarkRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-content relative flex flex-col md:gap-20 gap-8 md:pt-24 pt-12">
        {/* GIANT CTA */}
        <Reveal className="flex flex-col gap-6">
          <span className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
              Let's talk
            </span>
          </span>

          <MagneticLink
            href={`mailto:${footer.email}`}
            className="group inline-block w-fit font-display text-[12vw] leading-[0.9] tracking-tight text-paper transition-colors duration-500 hover:text-brass sm:text-[9vw] lg:text-[6.5vw]"
          >
            {footer.email}
            <span className="ml-4 inline-block -translate-y-2 text-brass opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              ↗
            </span>
          </MagneticLink>
        </Reveal>

        {/* MARQUEE STRIP */}
        <Marquee />

        {/* GRID */}
        <Reveal className="grid gap-14 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper/40">
              {footer.addressLabel}
            </span>
            <p className="max-w-xs font-display text-xl leading-snug text-paper/90">
              {footer.address}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper/40">
              Contact
            </span>
            <a
              href={`tel:${footer.phone.replace(/\s/g, "")}`}
              className="w-fit border-b border-transparent font-display text-xl text-paper/90 transition-colors hover:border-brass hover:text-brass"
            >
              {footer.phone}
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper/40">
              Follow
            </span>
            <div className="flex flex-col gap-2">
              {footer.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative w-fit font-mono text-[13px] uppercase tracking-[0.15em] text-paper/60 transition-colors hover:text-brass"
                >
                  {s.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brass transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* GHOST WORDMARK */}
        <div ref={wordmarkRef} className="relative -mx-4 overflow-hidden pt-8">
          <motion.img
            src={logo}
            alt="MUREC"
            initial={{ opacity: 0, y: 40 }}
            animate={wordmarkInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-40 object-contain"
          />
        </div>

        {/* LEGAL BAR */}
        <div className="flex flex-col gap-6 border-t border-paper/10 pb-10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-paper/40">
            {footer.disclaimer}
          </p>
          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40 md:flex-row md:items-center md:justify-between">
            <span>{footer.copyright}</span>
            <span>{footer.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
