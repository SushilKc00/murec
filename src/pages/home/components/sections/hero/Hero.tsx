import AnimatedText from "@/components/common/AnimatedText";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/ui/Button";
import { hero, heroVideo } from "@/pages/home/homePageData";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollToLegacy = () => {
    document.getElementById("legacy")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black/90">
      {/* video  */}
      <video
        className="absolute inset-0 h-full w-full object-cover scale-100 opacity-80 brightness-[0.55] contrast-110"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* glow effects  */}
      <div className="absolute -left-44 -top-44 h-130 w-130 rounded-full bg-violet-900/30 blur-[180px] animate-pulse" />

      <div className="absolute -bottom-55 -right-37 h-100 w-100 rounded-full bg-cyan-400/20 blur-[180px] animate-pulse" />

      {/* particles  */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="animate-float absolute h-1 w-1 rounded-full bg-white/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random(),
            }}
          />
        ))}
      </div>

      {/* main content  */}
      <div className="container-content relative z-20 mx-auto flex w-full flex-col gap-10">
        <Eyebrow tone="paper" className="text-sm!">
          {hero.eyebrow}
        </Eyebrow>

        <AnimatedText
          text={hero.title}
          className=" max-w-6xl text-[clamp(4rem,11vw,9rem)] font-medium italic leading-[0.88] tracking-tight text-white"
        />

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-8 text-white/70">
            {hero.subtitle}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button
              href={hero.cta.href}
              variant="primary"
              tone="paper"
              className="rounded-full border border-white/20 bg-white/80 px-8 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-white"
            >
              {hero.cta.label}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator  */}
      <div
        onClick={scrollToLegacy}
        className="absolute bottom-10 right-10 z-30 hidden items-center gap-4 md:flex cursor-pointer"
      >
        <div className="flex h-12 w-6 justify-center rounded-full border border-white/30">
          <span className="mt-2 h-2 w-2 animate-bounce rounded-full bg-white" />
        </div>

        <span className="text-xs uppercase tracking-[0.35em] text-white/60">
          Scroll
        </span>
      </div>
    </section>
  );
}
