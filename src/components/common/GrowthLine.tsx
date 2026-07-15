import { useInView } from "@/hooks/useInView";
import type { TimelineMarker } from "@/types/content";

interface GrowthLineProps {
  markers: TimelineMarker[];
  tone?: "ink" | "paper";
}

export default function GrowthLine({ markers, tone = "ink" }: GrowthLineProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const isPaper = tone === "paper";
  const lineColor = isPaper ? "bg-paper/25" : "bg-ink/15";
  const fillColor = "bg-brass";
  const textMuted = isPaper ? "text-paper/55" : "text-stone-dark";
  const textStrong = isPaper ? "text-paper" : "text-ink";

  return (
    <div ref={ref} className="w-full py-4">
      <div className="relative h-px w-full overflow-hidden rounded-full">
        <div className={`absolute inset-0 ${lineColor}`} />
        <div
          className={`absolute inset-y-0 left-0 ${fillColor}`}
          style={{
            width: inView ? "100%" : "0%",
            transition: "width 1.8s var(--ease-signature)",
          }}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {markers.map((marker, i) => (
          <div
            key={marker.year}
            className="flex flex-col gap-2"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(12px)",
              transition: `opacity 0.7s var(--ease-signature) ${0.25 + i * 0.18}s, transform 0.7s var(--ease-signature) ${
                0.25 + i * 0.18
              }s`,
            }}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${fillColor}`} />
            <span className={`font-mono text-sm ${textStrong}`}>{marker.year}</span>
            <span className={`text-sm leading-snug ${textMuted}`}>{marker.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
