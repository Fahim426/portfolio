import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { PROJECTS } from "../data";
import { EASE } from "../lib";
import SectionLabel from "./SectionLabel";
import SplitText from "./SplitText";
import Visual from "./Visuals";

export default function Work() {
  const [open, setOpen] = useState<string | null>("01");

  return (
    <section id="work" className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-40">
      <SectionLabel n="02" title="Selected work" />
      <h2 className="mb-16 md:mb-24 max-w-6xl font-serif font-light text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] tracking-tight">
        <SplitText text="Things I've shipped, *end to end.*" />
      </h2>

      <div className="border-b border-line">
        {PROJECTS.map((p) => {
          const isOpen = open === p.id;
          return (
            <div key={p.id} className="border-t border-line">
              <button
                onClick={() => setOpen(isOpen ? null : p.id)}
                aria-expanded={isOpen}
                data-cursor={isOpen ? "Close" : "Open"}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 py-7 text-left md:grid-cols-[72px_1fr_260px_150px_44px] md:py-10"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted">{p.id}</span>
                <h3
                  className={`font-serif text-[clamp(1.35rem,2.4vw,2.1rem)] font-light leading-[1.05] tracking-tight transition-all duration-500 group-hover:translate-x-3 ${
                    isOpen ? "text-accent" : ""
                  }`}
                >
                  {p.title}
                </h3>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:block">{p.kind}</span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:block">{p.period}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 135 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:text-accent"
                >
                  <Plus size={16} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-10 pb-14 pt-2 md:grid-cols-12 md:pl-[72px]">
                      <div className="md:col-span-7">
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:hidden">
                          {p.kind} · {p.period}
                        </p>
                        <p className="mb-2 font-serif text-2xl italic font-light leading-snug md:text-3xl">{p.blurb}</p>
                        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{p.org}</p>
                        <ul className="space-y-4">
                          {p.points.map((pt, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.07 }}
                              className="grid grid-cols-[28px_1fr] text-[15px] leading-relaxed text-fg/85"
                            >
                              <span className="pt-0.5 font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                              <span>{pt}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <div className="mt-8 flex flex-wrap gap-2">
                          {p.stack.map((s) => (
                            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
                        className="md:col-span-5"
                      >
                        <Visual kind={p.visual} />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
