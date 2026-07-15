// src/hooks/useScrollScale.ts
import { useEffect, useRef, useState } from "react";

interface UseScrollScaleOptions {
  fromScale?: number;
  toScale?: number;
}

export function useScrollScale<T extends HTMLElement>({
  fromScale = 1.22,
  toScale = 1,
}: UseScrollScaleOptions = {}) {
  const ref = useRef<T | null>(null);
  const [scale, setScale] = useState(fromScale);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh;
      const end = vh / 2 - rect.height / 2;
      const raw = (start - rect.top) / (start - end || 1);
      const progress = Math.min(1, Math.max(0, raw));
      setScale(fromScale + (toScale - fromScale) * progress);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [fromScale, toScale]);

  return { ref, scale };
}
