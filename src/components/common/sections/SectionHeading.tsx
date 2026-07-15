import Eyebrow from "@/components/common/Eyebrow";
import Reveal from "@/components/common/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  body?: string;
  tone?: "ink" | "paper";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "ink",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isPaperTone = tone === "paper";

  return (
    <div
      className={`flex flex-col gap-6 ${align === "center" ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      <Reveal>
        <Eyebrow tone={isPaperTone ? "paper" : "brass"}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`text-balance font-display text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.05] ${
            isPaperTone ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.16}>
          <p
            className={`max-w-xl text-balance text-base leading-relaxed md:text-lg ${
              isPaperTone ? "text-paper/70" : "text-stone-dark"
            }`}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
