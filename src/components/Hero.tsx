import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, Download, MessageCircle } from "lucide-react";
import { FACTS, PROFILE } from "../data";
import { EASE, scrollToId } from "../lib";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Subtle pointer tilt on the portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 14 });

  const up = (d: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.9, ease: EASE, delay: d },
  });

  return (
    <section id="hero" ref={ref} className="relative min-h-[100svh] pt-24 md:pt-28 pb-8 overflow-hidden">
      <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1500px] flex-col justify-between px-5 md:px-10">
        <motion.div {...up(0.1)} className="flex justify-between font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted">
          <span>Portfolio — 2026</span>
          <span className="hidden sm:block">{PROFILE.coords}</span>
          <span>Open to roles in the UAE</span>
        </motion.div>

        <div className="grid items-center gap-10 py-10 md:grid-cols-12 md:py-6">
          <motion.div style={{ y: nameY, opacity: fade }} className="md:col-span-8">
            <motion.p {...up(0.3)} className="mb-6 font-mono text-[11px] md:text-xs uppercase tracking-[0.22em] text-accent">
              AI &amp; Full-Stack Engineer
            </motion.p>
            <h1 className="font-serif font-light font-display-tight text-[clamp(3.2rem,8.2vw,7.5rem)]">
              <span className="block">
                <SplitText text="Abdul" play={ready} delay={0.15} />
              </span>
              <span className="block">
                <SplitText text="*Fahime*" play={ready} delay={0.3} />
              </span>
            </h1>
            <motion.p {...up(0.85)} className="mt-8 md:mt-10 max-w-xl text-base md:text-lg leading-relaxed text-muted">
              {PROFILE.intro}
            </motion.p>
            <motion.div {...up(1)} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={PROFILE.cv}
                  download={PROFILE.cvName}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-transform hover:scale-[1.03]"
                >
                  <Download size={16} className="transition-transform group-hover:translate-y-0.5" /> Download résumé
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-fg/50"
                >
                  <MessageCircle size={16} /> WhatsApp me
                </a>
              </Magnetic>
              <button
                onClick={() => scrollToId("work")}
                className="ml-1 inline-flex items-center gap-2 px-3 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg"
              >
                See work <ArrowDown size={14} />
              </button>
            </motion.div>
          </motion.div>

          {/* Portrait with rotating status ring */}
          <motion.div style={{ y: photoY }} className="md:col-span-4 flex justify-center md:justify-end">
            <motion.div
              {...up(0.5)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                mx.set((e.clientX - r.left) / r.width - 0.5);
                my.set((e.clientY - r.top) / r.height - 0.5);
              }}
              onMouseLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              style={{ perspective: 900 }}
              className="relative w-[min(72vw,360px)] md:w-full md:max-w-[400px] aspect-square"
            >
              <motion.div
                style={{ rotateX: rx, rotateY: ry }}
                className="relative h-full w-full overflow-hidden rounded-full border border-line"
              >
                <img
                  src="/image.jpeg"
                  alt="Portrait of Abdul Fahime"
                  className="h-full w-full object-cover grayscale-[0.15] contrast-[1.03]"
                  loading="eager"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.dl {...up(1.15)} className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {FACTS.map((f, i) => (
            <div key={f.k} className={`py-5 pr-4 ${i > 0 ? "md:border-l md:border-line md:pl-6" : ""} ${i === 1 ? "pl-4 border-l border-line md:pl-6" : ""} ${i === 3 ? "pl-4 border-l border-line md:pl-6" : ""}`}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{f.k}</dt>
              <dd className="mt-1.5 font-serif text-xl md:text-2xl font-light">{f.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
