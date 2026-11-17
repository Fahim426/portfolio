import { motion } from "motion/react";
import { EASE } from "../lib";

export default function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-12 md:mb-20 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
      <span className="text-accent">{n}</span>
      <span>{title}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
        className="h-px flex-1 origin-left bg-line"
      />
    </div>
  );
}
