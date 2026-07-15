import Eyebrow from "@/components/common/Eyebrow";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
import { contact } from "@/pages/home/homePageData";

export default function Contact() {
  return (
    <section className="relative overflow-hidden bg-paper py-12 md:py-40">
      <div
        className="animate-soft-bloom pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brass/15 blur-[130px]"
        aria-hidden
      />

      <div className="container-content relative flex flex-col items-center gap-8 text-center">
        <Reveal>
          <Eyebrow tone="brass">{contact.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-3xl text-balance font-display text-[clamp(2rem,6vw,4.5rem)] font-medium italic leading-[1.05] text-ink">
            {contact.title}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-lg text-stone-dark">{contact.body}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <Button
            href={contact.cta.href}
            variant="primary"
            tone="ink"
            className="mt-4"
          >
            {contact.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
