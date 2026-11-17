import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Moon, Sun, X, Menu } from "lucide-react";
import { PROFILE } from "../data";
import { scrollToId, type Theme } from "../lib";

const NAV = [
  { id: "profile", label: "Profile" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Header({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section = whichever crosses a thin band at the vertical middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -49% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-accent"
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
          solid ? "bg-bg/80 backdrop-blur-md border-line" : "bg-transparent border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-10">
          <button onClick={() => go("hero")} className="flex items-center gap-3 text-left" aria-label="Back to top">
            <span className="font-serif text-lg tracking-tight">
              Abdul <span className="italic">Fahime</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  active === n.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-accent" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg hover:border-fg/40"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.22 }}
                  className="grid"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href={PROFILE.cv}
              download={PROFILE.cvName}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bg transition-colors hover:bg-accent hover:text-accent-ink"
            >
              Résumé <ArrowUpRight size={13} />
            </a>
            <button
              className="md:hidden grid h-9 w-9 place-items-center rounded-full border border-line"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-bg px-5 pt-24 pb-8 flex flex-col justify-between md:hidden"
          >
            <nav className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.button
                  key={n.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.06 } }}
                  onClick={() => go(n.id)}
                  className="flex items-baseline gap-4 border-b border-line py-4 text-left font-serif text-5xl font-light"
                >
                  <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                  {n.label}
                </motion.button>
              ))}
            </nav>
            <a
              href={PROFILE.cv}
              download={PROFILE.cvName}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-accent-ink"
            >
              Download résumé <ArrowUpRight size={14} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
