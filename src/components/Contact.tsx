import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "../data";
import { scrollToTop, useUaeTime } from "../lib";
import Magnetic from "./Magnetic";
import SectionLabel from "./SectionLabel";
import SplitText from "./SplitText";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useUaeTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    { label: "WhatsApp", href: PROFILE.whatsapp, icon: <MessageCircle size={16} /> },
    { label: PROFILE.phoneDisplay, href: PROFILE.phoneHref, icon: <Phone size={16} /> },
    { label: "LinkedIn", href: PROFILE.linkedin, icon: <ArrowUpRight size={16} /> },
    { label: "GitHub", href: PROFILE.github, icon: <ArrowUpRight size={16} /> },
  ];

  return (
    <section id="contact" className="relative overflow-hidden pt-24 md:pt-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionLabel n="05" title="Contact" />

        <h2 className="font-serif font-light font-display-tight text-[clamp(2.8rem,7vw,6rem)]">
          <span className="block"><SplitText text="Let's build" /></span>
          <span className="block"><SplitText text="*together.*" delay={0.15} /></span>
        </h2>

        <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted">
          Based in Sharjah and available for immediate joining. If you're hiring in the UAE for AI, GenAI or full-stack
          engineering, I'd love to talk.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Email"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 font-serif text-lg text-accent-ink md:text-xl"
            >
              <span className="absolute inset-0 -translate-x-full bg-fg transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative transition-colors duration-500 group-hover:text-bg">{PROFILE.email}</span>
              <ArrowUpRight size={20} className="relative transition-all duration-500 group-hover:rotate-45 group-hover:text-bg" />
            </a>
          </Magnetic>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-fg/50 hover:text-fg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "c" : "n"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-2"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy email"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <ul className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label} className="border-b border-line">
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between py-6 pr-4 transition-all duration-300 hover:pl-3 sm:px-0 lg:px-6 lg:first:pl-0"
              >
                <span className="text-lg">{l.label}</span>
                <span className="text-muted transition-colors group-hover:text-accent">{l.icon}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="mx-auto mt-24 flex max-w-[1500px] flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:px-10">
        <span>© 2026 Y S Abdul Fahime</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Sharjah, UAE · <span className="tabular-nums text-fg">{time}</span> GST
        </span>
        <button onClick={scrollToTop} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
          Back to top <ArrowUp size={13} />
        </button>
      </footer>
    </section>
  );
}
