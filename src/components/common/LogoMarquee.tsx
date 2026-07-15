// LogoMarquee.tsx
import type { AssociationLogo } from "@/types/content";

interface LogoMarqueeProps {
  logos: AssociationLogo[];
}

function LogoTile({ logo }: { logo: AssociationLogo }) {
  return (
    <div
      className="
        group/tile flex h-24 w-52 shrink-0 items-center justify-center
        border border-ink/10 bg-white/80
        transition-colors duration-300
        hover:border-brass/50
      "
    >
      <img
        src={logo.src}
        alt={logo.name}
        loading="lazy"
        className="h-20 w-auto max-w-[65%] object-contain mix-blend-difference transition-opacity duration-300 group-hover/tile:opacity-100"
      />
    </div>
  );
}

export default function LogoMarquee({ logos }: LogoMarqueeProps) {
  const track = [...logos, ...logos];

  return (
    <div className="group relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linar-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linar-to-l from-paper to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-4 py-2 group-hover:[animation-play-state:paused]">
        {track.map((logo, i) => (
          <LogoTile key={`${logo.name}-${i}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}

// import type { AssociationLogo } from "@/types/content";

// interface LogoMarqueeProps {
//   logos: AssociationLogo[];
// }

// export default function LogoMarquee({ logos }: LogoMarqueeProps) {
//   const track = [...logos, ...logos];

//   return (
//     <div className="group relative w-full overflow-hidden">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-paper to-transparent" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-paper to-transparent" />

//       <div className="animate-marquee flex w-max items-center gap-16 group-hover:[animation-play-state:paused] p-16">
//         {track.map((logo, i) => (
//           <img
//             key={`${logo.name}-${i}`}
//             src={logo.src}
//             alt={logo.name}
//             loading="lazy"
//             className="w-40 h-14 shrink-0 object-contain grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 bg-ink"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
