import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { CERT, EDUCATION, ROLES } from "../data";
import { EASE } from "../lib";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-40">
      <SectionLabel n="04" title="Experience & education" />

      <div ref={ref} className="relative">
        {/* progress rail */}
        <div className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-[calc(25%-1px)]" />
        <motion.div
          style={{ scaleY: line }}
          className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-accent md:left-[calc(25%-1px)]"
        />

        {ROLES.map((r) => (
          <motion.article
            key={r.title + r.period}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative grid gap-4 pb-16 pl-8 md:grid-cols-[25%_1fr] md:gap-16 md:pb-24 md:pl-0"
          >
            <span className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg md:left-[calc(25%-6px)]" />
            <div className="md:pr-12 md:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{r.period}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{r.place}</p>
            </div>
            <div className="md:pl-4">
              <h3 className="font-serif text-3xl font-light leading-tight tracking-tight md:text-4xl">{r.title}</h3>
              <p className="mt-2 text-lg text-muted">{r.org}</p>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-fg/85 md:text-base">{r.text}</p>
              {r.link.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {r.link.map((l) => (
                    <span key={l} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                      {l}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-[1.4fr_1fr]">
        <div className="bg-bg p-7 md:p-10">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Education</p>
          <h3 className="font-serif text-3xl font-light leading-tight md:text-4xl">{EDUCATION.degree}</h3>
          <p className="mt-3 text-muted">{EDUCATION.school}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{EDUCATION.period}</p>
        </div>
        <div className="bg-bg p-7 md:p-10">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Certification</p>
          <h3 className="font-serif text-3xl font-light leading-tight md:text-4xl">{CERT.name}</h3>
          <p className="mt-3 text-muted">{CERT.issuer}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{CERT.date}</p>
        </div>
      </div>
    </section>
  );
}
