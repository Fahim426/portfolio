import { motion } from "motion/react";
import { SKILLS } from "../data";
import { EASE } from "../lib";
import SectionLabel from "./SectionLabel";

const ALL = SKILLS.flatMap((g) => g.items);
const half = Math.ceil(ALL.length / 2);
const ROW_A = ALL.slice(0, half);
const ROW_B = ALL.slice(half);

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track flex gap-10 ${reverse ? "reverse" : ""}`}>
        {loop.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.1] tracking-tight text-fg/90 transition-colors hover:text-accent"
          >
            {s}
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionLabel n="03" title="Toolkit" />
      </div>

      <div className="space-y-2 py-4 md:space-y-4" aria-hidden>
        <Row items={ROW_A} />
        <Row items={ROW_B} reverse />
      </div>

      <div className="mx-auto mt-20 max-w-[1500px] px-5 md:mt-28 md:px-10">
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((g, i) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 }}
              className="border-b border-line py-8 pr-6 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-8"
            >
              <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{g.group}</h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
