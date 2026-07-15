import { useState } from "react";
import { useScrolled } from "@/hooks/useScrolled";
import { navLinks, logo } from "@/pages/home/homePageData";
import Button from "@/components/ui/Button";

export default function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(244,241,232,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="container-content flex h-20 items-center justify-between md:h-24">
        <a href="/" className="flex items-center gap-3" aria-label="MUREC home">
          <img src={logo} alt="MUREC" className="h-6 w-auto brightness-0 invert md:h-7" />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.slice(0, 6).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-paper/70 transition-colors hover:text-paper"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-brass transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="https://murec.com/contact.php" variant="ghost" tone="paper">
            Contact
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className="h-px w-6 bg-paper transition-transform duration-300"
            style={{ transform: open ? "translateY(4px) rotate(45deg)" : "none" }}
          />
          <span
            className="h-px w-6 bg-paper transition-transform duration-300"
            style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : "none" }}
          />
        </button>
      </div>

      <div
        className="overflow-hidden bg-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden"
        style={{ maxHeight: open ? "480px" : "0px" }}
      >
        <nav className="container-content flex flex-col gap-1 pb-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="border-b border-paper/10 py-4 font-display text-xl text-paper/90 transition-colors hover:text-brass"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
