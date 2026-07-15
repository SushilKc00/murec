import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";
type Tone = "ink" | "paper";

interface BaseProps {
  variant?: Variant;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const base =
  "inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ease-out";

const variants: Record<Variant, Record<Tone, string>> = {
  primary: {
    ink: "bg-ink text-paper px-7 py-4 rounded-full hover:bg-brass hover:text-ink",
    paper: "bg-paper text-ink px-7 py-4 rounded-full hover:bg-brass hover:text-ink",
  },
  ghost: {
    ink: "border border-ink/25 text-ink px-7 py-4 rounded-full hover:border-brass hover:text-brass",
    paper: "border border-paper/30 text-paper px-7 py-4 rounded-full hover:border-brass hover:text-brass",
  },
  link: {
    ink: "text-ink px-0 py-1 group",
    paper: "text-paper px-0 py-1 group",
  },
};

export default function Button({
  variant = "primary",
  tone = "ink",
  children,
  className = "",
  href,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant][tone]} ${className}`;

  const content =
    variant === "link" ? (
      <>
        <span className="relative">
          {children}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-300 ease-out group-hover:scale-x-100" />
        </span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </>
    ) : (
      <>
        {children}
        <span aria-hidden>→</span>
      </>
    );

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
