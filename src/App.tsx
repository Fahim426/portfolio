import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig } from "motion/react";
import { setLenis, useTheme } from "./lib";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);
  const { theme, toggle } = useTheme();
  const done = useCallback(() => setLoading(false), []);

  // Smooth scrolling (skipped for reduced-motion users)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Hold the page still while the intro plays
  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    if (!loading) window.scrollTo(0, 0);
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <Cursor />
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero ready={!loading} />
        <Profile />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  );
}
