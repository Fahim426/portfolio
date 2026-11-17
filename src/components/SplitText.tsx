import { motion } from "motion/react";
import { EASE } from "../lib";

interface Props {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** When set, animation is driven by this flag instead of scroll visibility */
  play?: boolean;
}

/**
 * Word-by-word masked slide-up reveal.
 * Wrap a phrase in *asterisks* to render it as the italic accent.
 */
export default function SplitText({ text, className = "", delay = 0, stagger = 0.06, play }: Props) {
  let italic = false;
  const words = text.split(" ").map((raw) => {
    const startsItalic = raw.startsWith("*");
    if (startsItalic) italic = true;
    const clean = raw.replace(/\*/g, "");
    const out = { clean, italic };
    if (raw.endsWith("*")) italic = false;
    return out;
  });

  const trigger =
    play === undefined
      ? { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
      : { initial: "hidden", animate: play ? "show" : "hidden" };

  // The trigger lives on the unclipped parent: words start translated outside their
  // overflow-hidden masks, so observing them directly would never report them visible.
  return (
    <motion.span {...trigger} className={className} aria-label={words.map((w) => w.clean).join(" ")}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.05em] -mr-[0.05em]"
        >
          <motion.span
            variants={{
              hidden: { y: "112%", rotate: 3 },
              show: {
                y: "0%",
                rotate: 0,
                transition: { duration: 1.05, ease: EASE, delay: delay + i * stagger },
              },
            }}
            className={`inline-block origin-bottom-left ${w.italic ? "italic text-accent" : ""}`}
          >
            {w.clean}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  );
}
