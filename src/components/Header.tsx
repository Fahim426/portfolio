import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownToLine, X, Github, Linkedin, Mail } from 'lucide-react';
import { generateResumePdf } from '../utils/pdfGenerator';
import { PERSONAL_INFO } from '../data';
import TextScramble from './TextScramble';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [showFloating, setShowFloating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating hamburger once scrolled past 150px
      if (window.scrollY > 150) {
        setShowFloating(true);
      } else {
        setShowFloating(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Works', href: '#works' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* 1. Hero Static Header (Scrolls away with page) */}
      <header 
        id="hero_header" 
        className="absolute top-0 left-0 w-full z-30 py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center bg-transparent text-charcoal-text font-sans"
      >
        <div className="flex flex-col">
          <span className="font-display font-black text-sm tracking-widest uppercase">
            {PERSONAL_INFO.name}
          </span>
          <span className="font-mono text-[9px] text-charcoal-text/60 tracking-wider uppercase mt-0.5">
            {PERSONAL_INFO.title}
          </span>
        </div>

        {/* Desktop Hero Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-charcoal-text/75 hover:text-charcoal-text tracking-wider uppercase relative py-1 transition-all group"
            >
              <TextScramble text={item.label} triggerOnScroll={false} triggerOnHover={true} />
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-charcoal-text transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => generateResumePdf()}
            className="flex items-center space-x-1.5 font-mono text-[11px] px-4 py-2 border border-charcoal-text/15 hover:border-charcoal-text text-charcoal-text bg-transparent transition-all cursor-pointer rounded-full uppercase tracking-wider font-medium"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </button>
        </div>
      </header>

      {/* 2. Floating Circular Menu Trigger (Fixed top-right, fades in on scroll) */}
      <AnimatePresence>
        {showFloating && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={() => setMenuOpen(true)}
            className="fixed top-6 right-6 md:right-12 z-40 w-14 h-14 rounded-full bg-cream-bg border border-charcoal-text/15 shadow-xl flex flex-col justify-center items-center gap-1.5 cursor-pointer group hover:scale-105 transition-all"
            aria-label="Open Navigation Menu"
          >
            {/* Custom two-line hamburger to match target site */}
            <span className="w-5 h-[1.5px] bg-charcoal-text transition-transform duration-300 group-hover:translate-y-[-1px]"></span>
            <span className="w-5 h-[1.5px] bg-charcoal-text transition-transform duration-300 group-hover:translate-y-[1px]"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 3. Fullscreen Navigation Overlay Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-dark-bg text-cream-text flex flex-col justify-between p-6 md:p-16 lg:p-24"
          >
            {/* Header / Top row of Drawer */}
            <div className="flex justify-between items-center w-full">
              <div className="flex flex-col">
                <span className="font-display font-black text-sm tracking-widest uppercase">
                  {PERSONAL_INFO.name}
                </span>
                <span className="font-mono text-[9px] text-cream-text/60 tracking-wider uppercase mt-0.5">
                  NAVIGATION / MENU
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setMenuOpen(false)}
                className="w-14 h-14 rounded-full border border-cream-text/15 flex items-center justify-center cursor-pointer hover:bg-cream-text hover:text-dark-bg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Middle row: Massive Vertical Links */}
            <nav className="flex flex-col space-y-6 md:space-y-8 my-auto">
              <a
                href="#hero"
                onClick={() => setMenuOpen(false)}
                className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter uppercase text-cream-text hover:text-white transition-colors flex items-baseline gap-4 group"
              >
                <span className="font-mono text-xs text-cream-text/30 group-hover:text-cream-text transition-colors">/ 00</span>
                <TextScramble text="HOME" triggerOnScroll={false} triggerOnHover={true} />
              </a>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter uppercase transition-colors flex items-baseline gap-4 group ${
                      isActive ? 'text-white' : 'text-cream-text/60 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs text-cream-text/30 group-hover:text-cream-text transition-colors">
                      / 0{index + 1}
                    </span>
                    <TextScramble text={item.label} triggerOnScroll={false} triggerOnHover={true} />
                  </a>
                );
              })}
            </nav>

            {/* Bottom row: Social Links and Copyright */}
            <div className="w-full pt-8 border-t border-cream-text/10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex space-x-8 font-mono text-[10px] tracking-widest text-cream-text/40">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors uppercase"
                >
                  GITHUB
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors uppercase"
                >
                  LINKEDIN
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-white transition-colors uppercase"
                >
                  EMAIL
                </a>
              </div>

              <div className="font-mono text-[10px] text-cream-text/30 tracking-widest">
                © 2026 — ALL RIGHTS RESERVED
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
