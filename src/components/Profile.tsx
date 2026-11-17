import { motion } from "motion/react";
import { PILLARS, PROFILE } from "../data";
import { EASE } from "../lib";
import ScrollWords from "./ScrollWords";
import SectionLabel from "./SectionLabel";

export default function Profile() {
  return (
    <section id="profile" className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-40">
      <SectionLabel n="01" title="Profile" />
      <ScrollWords
        text={PROFILE.summary}
        className="max-w-[1100px] font-serif font-light text-[clamp(1.35rem,2.4vw,2.2rem)] leading-[1.3] tracking-tight"
      />

      <div className="mt-20 md:mt-32 grid gap-px bg-line md:grid-cols-3 border border-line">
        {PILLARS.map((p, i) => (
          <motion.article
            key={p.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
            className="group relative bg-bg p-7 md:p-9 transition-colors duration-500 hover:bg-surface"
          >
            <div className="mb-14 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>{p.n}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-line transition-colors duration-500 group-hover:bg-accent" />
            </div>
            <h3 className="mb-4 font-serif text-3xl font-light">{p.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{p.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
