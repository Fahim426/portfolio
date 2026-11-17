import { useEffect, useState } from "react";
import { animate, motion } from "motion/react";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(0, 100, {
      duration: reduced ? 0.2 : 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(onDone, reduced ? 0 : 250),
    });
    // Failsafe: never leave a visitor stuck behind the intro if frames are throttled
    const failsafe = setTimeout(onDone, 4000);
    return () => {
      controls.stop();
      clearTimeout(failsafe);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-bg text-fg flex flex-col justify-between p-6 md:p-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>Portfolio / 2026</span>
        <span>Sharjah, UAE</span>
      </div>

      <div className="font-serif text-[clamp(2.4rem,9vw,7rem)] font-light leading-none tracking-tight">
        <div className="overflow-hidden pb-2">
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            Abdul <span className="italic text-accent">Fahime</span>
          </motion.div>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">AI &amp; Full-Stack Engineer</div>
        <div className="font-serif text-6xl md:text-8xl font-light tabular-nums leading-none">
          {String(n).padStart(2, "0")}
        </div>
      </div>

      <motion.div
        className="absolute left-0 bottom-0 h-[3px] bg-accent origin-left"
        style={{ width: "100%", scaleX: n / 100 }}
      />
    </motion.div>
  );
}
