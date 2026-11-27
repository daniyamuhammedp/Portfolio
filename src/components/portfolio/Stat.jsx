
import { useEffect, useRef, useState } from "react";

export default function Stat({ value, suffix = "", label }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame;
    let observer;

    const startAnimation = () => {
      const start = performance.now();
      const duration = 1100;

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        setCurrent(
          Math.round(value * (1 - Math.pow(1 - progress, 3)))
        );

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startAnimation();
        observer.disconnect();
      }
    }, { rootMargin: "-60px" });

    observer.observe(element);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div ref={ref} className="border-l border-white/10 pl-4 sm:pl-6">
      <div className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        {String(current).padStart(2, "0")}
        <span className="text-primary">{suffix}</span>
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
