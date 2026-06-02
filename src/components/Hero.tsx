import { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { ArrowDown, FileText } from 'lucide-react';
import { generateResumePdf } from '../utils/pdfGenerator';
import TextScramble from './TextScramble';

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const summaryText = "Artificial Intelligence & Data Science graduate with a focus on crafting scalable Generative AI engines, full-stack pipelines, and deep-learning visual systems. Experienced in building real-time voice agents, conversational assistants, and model GPU optimizations using Python, PyTorch, React, and FastAPI.";

  return (
    <section 
      id="hero" 
      className="relative lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-28 pb-8 bg-cream-bg text-charcoal-text overflow-hidden z-10"
    >
      {/* Decorative background grid and grain overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none opacity-40" 
      />

      {/* Main Container - Split Grid Layout */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto relative z-10 pt-4 lg:pt-0">
        
        {/* Left Column: Branding, Summary, Actions, and Status Indicators */}
        <div className="lg:col-span-7 flex flex-col space-y-6 sm:space-y-8 text-left">
          
          {/* Main Title Header */}
          <div>
            <span className="font-mono text-[9px] sm:text-[10px] text-charcoal-text/45 tracking-[0.25em] uppercase block mb-2">
              PORTFOLIO PROFILE
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[4.8vw] xl:text-[5.4vw] tracking-tighter uppercase leading-[0.88] select-none"
            >
              <span className="block">Y S ABDUL</span>
              <span className="block text-charcoal-text/25">FAHIME</span>
            </motion.h1>
          </div>

          {/* Large Summary Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-[19px] lg:text-[20px] text-charcoal-text/80 leading-relaxed font-sans text-left max-w-2xl text-justify"
          >
            {summaryText}
          </motion.p>

          {/* Action Button CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={() => generateResumePdf()}
              className="flex items-center space-x-2 bg-charcoal-text hover:bg-charcoal-text/90 text-cream-bg font-bold font-mono text-[12px] sm:text-xs px-6 py-4.5 rounded-full tracking-wider uppercase transition-all cursor-pointer shadow-md hover:scale-[1.02]"
            >
              <FileText className="w-4 h-4" />
              <TextScramble text="DOWNLOAD RESUME (PDF)" triggerOnScroll={false} triggerOnHover={true} />
            </button>
            <a
              href="#contact"
              className="flex items-center space-x-2 border border-charcoal-text/15 hover:border-charcoal-text text-charcoal-text bg-transparent font-bold font-mono text-[12px] sm:text-xs px-6 py-4.5 rounded-full tracking-wider uppercase transition-all hover:bg-charcoal-text/5"
            >
              <TextScramble text="GET IN TOUCH ↗" triggerOnScroll={false} triggerOnHover={true} />
            </a>
          </motion.div>

          {/* Status Metadata details */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-6 border-t border-charcoal-text/10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] sm:text-xs text-charcoal-text/50 tracking-wider"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold uppercase text-charcoal-text/75">AVAILABLE FOR WORK / 2026</span>
            </div>
            <div className="uppercase font-semibold">LOCATED IN KERALA, INDIA</div>
            <a 
              href="#services" 
              className="flex items-center gap-1.5 text-charcoal-text/80 hover:text-charcoal-text font-bold hover:translate-x-0.5 transition-transform"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </motion.div>

        </div>

        {/* Right Column: Large Circular Profile Photo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center mt-6 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="relative group z-20"
          >
            {/* Circular Image Container */}
            <div className="relative w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] md:w-[320px] md:h-[320px] lg:w-[340px] lg:h-[340px] xl:w-[380px] xl:h-[380px] rounded-full overflow-hidden border border-charcoal-text/10 bg-charcoal-text/5 shadow-2xl transition-all duration-700 hover:scale-[1.02] hover:shadow-3xl">
              {!imageError ? (
                <img
                  src="/image.jpeg"
                  alt="Y S Abdul Fahime Profile Portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover filter grayscale contrast-[1.08] saturate-0 hover:grayscale-0 hover:contrast-[1.02] transition-all duration-700 ease-out scale-105 hover:scale-100 rounded-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-charcoal-text text-cream-bg relative overflow-hidden rounded-full">
                  <span className="font-display font-black text-8xl opacity-10 select-none">AF</span>
                  <span className="font-mono text-[9px] tracking-[0.25em] uppercase font-bold absolute bottom-8">PORTRAIT</span>
                </div>
              )}
              
              {/* Overlay border details */}
              <div className="absolute inset-0 border border-charcoal-text/5 rounded-full pointer-events-none" />
            </div>
          </motion.div>
        </div>

      </div>

      {/* Bottom Bar Info */}
      <div className="max-w-7xl mx-auto w-full pt-4 border-t border-charcoal-text/5 flex justify-between items-center font-mono text-[9px] text-charcoal-text/30 tracking-widest uppercase relative z-10 mt-8 lg:mt-0">
        <span>© PORTFOLIO 2026</span>
        <span>Y S ABDUL FAHIME</span>
      </div>
    </section>
  );
}
