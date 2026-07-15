interface EyebrowProps {
  children: React.ReactNode;
  tone?: "ink" | "paper" | "brass";
  className?: string;
}

const toneClasses: Record<string, string> = {
  ink: "text-ink/60",
  paper: "text-paper/60",
  brass: "text-brass",
};

export default function Eyebrow({ children, tone = "ink", className = "" }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] ${toneClasses[tone]} ${className}`}
    >
      <span className="h-px w-6 bg-current opacity-60" />
      {children}
    </span>
  );
}
